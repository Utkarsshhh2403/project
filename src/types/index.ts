export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  joinDate: Date;
  followers: number;
  following: number;
}

export interface Blog {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: User;
  createdAt: Date;
  updatedAt: Date;
  likes: number;
  comments: Comment[];
  tags: string[];
  readTime: number;
  isLiked?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  author: User;
  createdAt: Date;
  likes: number;
  isLiked?: boolean;
}