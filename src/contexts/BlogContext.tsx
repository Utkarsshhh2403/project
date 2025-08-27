import React, { createContext, useContext, ReactNode } from 'react';
import { useBlogData } from '../hooks/useBlogData';
import { Blog, Comment, User } from '../types';

interface BlogContextType {
  blogs: Blog[];
  users: User[];
  user: User;
  addBlog: (blogData: Omit<Blog, 'id' | 'author' | 'createdAt' | 'updatedAt' | 'likes' | 'comments'>) => Blog;
  updateBlog: (id: string, updates: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;
  toggleLike: (id: string) => void;
  addComment: (blogId: string, content: string) => void;
  toggleCommentLike: (blogId: string, commentId: string) => void;
}

const BlogContext = createContext<BlogContextType | undefined>(undefined);

export const BlogProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const blogData = useBlogData();

  return (
    <BlogContext.Provider value={blogData}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (context === undefined) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};