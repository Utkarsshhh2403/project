import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Clock, Tag } from 'lucide-react';
import { useBlog } from '../contexts/BlogContext';
import { Blog } from '../types';

const Home: React.FC = () => {
  const { blogs, toggleLike } = useBlog();
  const [searchParams] = useSearchParams();
  const [selectedTag, setSelectedTag] = useState<string>('');
  const searchQuery = searchParams.get('search') || '';

  const filteredBlogs = useMemo(() => {
    return blogs.filter(blog => {
      const matchesSearch = !searchQuery || 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.author.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesTag = !selectedTag || blog.tags.includes(selectedTag);
      
      return matchesSearch && matchesTag;
    });
  }, [blogs, searchQuery, selectedTag]);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    blogs.forEach(blog => {
      blog.tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, [blogs]);

  const handleLike = (e: React.MouseEvent, blogId: string) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike(blogId);
  };

  const stripHtml = (html: string) => {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || '';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Discover Amazing Stories
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Read, write, and share stories that matter. Join our community of passionate writers and readers.
        </p>
      </div>

      {/* Search Results Header */}
      {searchQuery && (
        <div className="mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-800">
            <span className="font-semibold">{filteredBlogs.length}</span> result{filteredBlogs.length !== 1 ? 's' : ''} found for "{searchQuery}"
          </p>
        </div>
      )}

      {/* Tags Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedTag('')}
            className={`px-3 py-1 rounded-full text-sm transition-colors ${
              !selectedTag
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
              className={`px-3 py-1 rounded-full text-sm transition-colors ${
                selectedTag === tag
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Grid */}
      <div className="space-y-8">
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <MessageCircle className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No blogs found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery 
                ? "Try adjusting your search terms or browse all blogs."
                : "Be the first to share your story!"
              }
            </p>
            <Link
              to="/create"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Write Your First Blog
            </Link>
          </div>
        ) : (
          filteredBlogs.map((blog: Blog) => (
            <article
              key={blog.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
            >
              <Link to={`/blog/${blog.id}`} className="block p-6">
                {/* Author Info */}
                <div className="flex items-center space-x-3 mb-4">
                  <img
                    src={blog.author.avatar}
                    alt={blog.author.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{blog.author.name}</p>
                    <p className="text-sm text-gray-600">
                      {formatDistanceToNow(blog.createdAt, { addSuffix: true })}
                    </p>
                  </div>
                </div>

                {/* Blog Content */}
                <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                  {blog.title}
                </h2>
                
                <p className="text-gray-700 mb-4 leading-relaxed">
                  {blog.excerpt || stripHtml(blog.content).slice(0, 200) + '...'}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                    >
                      <Tag className="h-3 w-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{blog.readTime} min read</span>
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={(e) => handleLike(e, blog.id)}
                      className={`flex items-center space-x-1 hover:text-red-500 transition-colors ${
                        blog.isLiked ? 'text-red-500' : ''
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${blog.isLiked ? 'fill-current' : ''}`} />
                      <span>{blog.likes}</span>
                    </button>
                    
                    <span className="flex items-center space-x-1">
                      <MessageCircle className="h-4 w-4" />
                      <span>{blog.comments.length}</span>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Home;