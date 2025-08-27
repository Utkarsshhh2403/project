import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { formatDistanceToNow, format } from 'date-fns';
import { Calendar, Heart, MessageCircle, Users, UserCheck, Edit } from 'lucide-react';
import { useBlog } from '../contexts/BlogContext';

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { users, blogs, user: currentUser } = useBlog();

  const profileUser = users.find(u => u.id === id);
  const userBlogs = blogs.filter(blog => blog.author.id === id);
  const totalLikes = userBlogs.reduce((sum, blog) => sum + blog.likes, 0);

  if (!profileUser) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">User not found</h2>
          <p className="text-gray-600 mb-6">The profile you're looking for doesn't exist.</p>
          <Link
            to="/"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const isOwnProfile = profileUser.id === currentUser.id;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-8">
        <div className="p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
            {/* Avatar */}
            <img
              src={profileUser.avatar}
              alt={profileUser.name}
              className="h-24 w-24 md:h-32 md:w-32 rounded-full object-cover border-4 border-gray-100"
            />

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2 sm:mb-0">
                  {profileUser.name}
                </h1>
                {isOwnProfile && (
                  <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                    <Edit className="h-4 w-4 mr-1" />
                    Edit Profile
                  </button>
                )}
              </div>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {profileUser.bio}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Joined {format(profileUser.joinDate, 'MMMM yyyy')}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{profileUser.followers} followers</span>
                </div>
                <div className="flex items-center space-x-1">
                  <UserCheck className="h-4 w-4" />
                  <span>{profileUser.following} following</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{userBlogs.length}</div>
                  <div className="text-sm text-gray-600">Blog{userBlogs.length !== 1 ? 's' : ''}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{totalLikes}</div>
                  <div className="text-sm text-gray-600">Total Likes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    {userBlogs.reduce((sum, blog) => sum + blog.comments.length, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Comments Received</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User's Blogs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">
            {isOwnProfile ? 'Your Blogs' : `${profileUser.name}'s Blogs`}
          </h2>
        </div>

        <div className="p-6">
          {userBlogs.length === 0 ? (
            <div className="text-center py-12">
              <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {isOwnProfile ? "You haven't written any blogs yet" : "No blogs published yet"}
              </h3>
              <p className="text-gray-600 mb-6">
                {isOwnProfile 
                  ? "Share your thoughts and experiences with the community."
                  : `${profileUser.name} hasn't published any blogs yet.`
                }
              </p>
              {isOwnProfile && (
                <Link
                  to="/create"
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
                >
                  Write Your First Blog
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {userBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="pb-6 border-b border-gray-200 last:border-b-0 last:pb-0"
                >
                  <Link to={`/blog/${blog.id}`} className="block group">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">
                        {formatDistanceToNow(blog.createdAt, { addSuffix: true })}
                        {blog.updatedAt > blog.createdAt && ' (edited)'}
                      </span>
                      {isOwnProfile && (
                        <Link
                          to={`/edit/${blog.id}`}
                          className="text-sm text-blue-600 hover:text-blue-700 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Edit
                        </Link>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {blog.title}
                    </h3>
                    
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {blog.excerpt || blog.content.replace(/<[^>]*>/g, '').slice(0, 200) + '...'}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <span>{blog.readTime} min read</span>
                        <div className="flex flex-wrap gap-1">
                          {blog.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs"
                            >
                              {tag}
                            </span>
                          ))}
                          {blog.tags.length > 3 && (
                            <span className="text-xs text-gray-500">+{blog.tags.length - 3} more</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>{blog.likes}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <MessageCircle className="h-4 w-4" />
                          <span>{blog.comments.length}</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;