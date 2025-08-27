import { useState, useCallback } from 'react';
import { Blog, Comment, User } from '../types';
import { mockBlogs, mockUsers, currentUser } from '../data/mockData';

export const useBlogData = () => {
  const [blogs, setBlogs] = useState<Blog[]>(mockBlogs);
  const [users] = useState<User[]>(mockUsers);
  const [user] = useState<User>(currentUser);

  const addBlog = useCallback((blogData: Omit<Blog, 'id' | 'author' | 'createdAt' | 'updatedAt' | 'likes' | 'comments'>) => {
    const newBlog: Blog = {
      ...blogData,
      id: Date.now().toString(),
      author: user,
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      comments: [],
      isLiked: false
    };
    setBlogs(prev => [newBlog, ...prev]);
    return newBlog;
  }, [user]);

  const updateBlog = useCallback((id: string, updates: Partial<Blog>) => {
    setBlogs(prev => prev.map(blog => 
      blog.id === id 
        ? { ...blog, ...updates, updatedAt: new Date() }
        : blog
    ));
  }, []);

  const deleteBlog = useCallback((id: string) => {
    setBlogs(prev => prev.filter(blog => blog.id !== id));
  }, []);

  const toggleLike = useCallback((id: string) => {
    setBlogs(prev => prev.map(blog => {
      if (blog.id === id) {
        const isLiked = !blog.isLiked;
        return {
          ...blog,
          isLiked,
          likes: isLiked ? blog.likes + 1 : blog.likes - 1
        };
      }
      return blog;
    }));
  }, []);

  const addComment = useCallback((blogId: string, content: string) => {
    const newComment: Comment = {
      id: Date.now().toString(),
      content,
      author: user,
      createdAt: new Date(),
      likes: 0,
      isLiked: false
    };

    setBlogs(prev => prev.map(blog => 
      blog.id === blogId 
        ? { ...blog, comments: [...blog.comments, newComment] }
        : blog
    ));
  }, [user]);

  const toggleCommentLike = useCallback((blogId: string, commentId: string) => {
    setBlogs(prev => prev.map(blog => {
      if (blog.id === blogId) {
        return {
          ...blog,
          comments: blog.comments.map(comment => {
            if (comment.id === commentId) {
              const isLiked = !comment.isLiked;
              return {
                ...comment,
                isLiked,
                likes: isLiked ? comment.likes + 1 : comment.likes - 1
              };
            }
            return comment;
          })
        };
      }
      return blog;
    }));
  }, []);

  return {
    blogs,
    users,
    user,
    addBlog,
    updateBlog,
    deleteBlog,
    toggleLike,
    addComment,
    toggleCommentLike
  };
};