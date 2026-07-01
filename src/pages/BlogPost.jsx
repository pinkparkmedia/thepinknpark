import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/blog/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching blog post:', err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-950 dark:text-white">Post not found</h1>
        <Link to="/blog" className="text-pink-600 hover:underline mt-4 inline-block">Back to Blog</Link>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto">
      <Link 
        to="/blog" 
        className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-pink-600 transition mb-8"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Insights
      </Link>

      <header className="space-y-6 mb-12">
        <div className="text-sm font-black text-pink-600 uppercase tracking-widest">
          {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-gray-950 dark:text-white leading-tight">
          {post.title}
        </h1>
      </header>

      <div className="prose prose-lg dark:prose-invert prose-pink max-w-none prose-headings:font-black prose-headings:tracking-tight prose-a:text-pink-600 prose-a:no-underline hover:prose-a:underline">
        <ReactMarkdown>
          {post.content.split('\n').slice(1).join('\n')}
        </ReactMarkdown>
      </div>

      <footer className="mt-16 pt-8 border-t border-gray-100 dark:border-gray-800">
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-lg font-bold text-gray-950 dark:text-white">Enjoyed this article?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Check out our battle-tested collection for the tools mentioned.</p>
          </div>
          <Link 
            to="/" 
            className="px-6 py-3 bg-pink-600 hover:bg-pink-700 text-white text-sm font-black uppercase tracking-wider rounded-xl shadow-lg shadow-pink-500/20 transition active:scale-95"
          >
            Explore The AI Vault
          </Link>
        </div>
      </footer>
    </article>
  );
}
