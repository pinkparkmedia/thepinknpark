import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching blog posts:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black tracking-tight text-gray-950 dark:text-white sm:text-5xl">
          The <span className="text-pink-600">Blog</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-400 font-medium">
          Strategic insights on AI automation, marketing operations, and enterprise efficiency.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm">
          <p className="text-gray-500 font-medium">No blog posts found. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <Link 
              key={post.slug} 
              to={`/blog/${post.slug}`}
              className="group flex flex-col bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <div className="p-8 flex-grow space-y-4">
                <div className="text-xs font-bold text-pink-600 uppercase tracking-widest">
                  {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </div>
                <h2 className="text-2xl font-black text-gray-950 dark:text-white group-hover:text-pink-600 transition-colors line-clamp-2 leading-tight">
                  {post.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium leading-relaxed line-clamp-3">
                  {post.summary}
                </p>
              </div>
              <div className="px-8 py-5 bg-gray-50/50 dark:bg-gray-700/30 border-t border-gray-50 dark:border-gray-700 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-900 dark:text-white">Read Article</span>
                <svg className="h-4 w-4 text-pink-600 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
