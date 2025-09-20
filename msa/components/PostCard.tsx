import React from 'react';

type Post = {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  author: string;
};

export default function PostCard({ post }: { post: Post }) {
  return (
    <div className="bg-white/20 rounded-2xl shadow-lg p-6 mb-6 transition-transform hover:scale-105 hover:shadow-2xl border border-white/20 backdrop-blur-md">
      <h2 className="text-xl font-bold bg-gradient-to-r from-[#2C2850] to-[#635CB6] bg-clip-text text-transparent mb-2">
        {post.title}
      </h2>
      <div className="text-gray-200 mb-2 line-clamp-2">{post.body}</div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>By {post.author}</span>
        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
