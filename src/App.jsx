import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ToolDetail from './pages/ToolDetail';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Spotlight from './pages/Spotlight';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col font-sans">
        
        {/* Sticky Header Bar */}
        <header className="sticky top-0 z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur border-b border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              {/* Logo Icon */}
              <div className="bg-pink-600 text-white p-2 rounded-xl shadow-md shadow-pink-500/20 group-hover:scale-105 transition-transform duration-200">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight text-gray-950 dark:text-white flex items-center gap-1">
                  The <span className="text-pink-600 dark:text-pink-500">Pinknpark</span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-pink-500 -mt-1">
                  The AI Vault
                </span>
              </div>
            </Link>

            {/* Header Navigation Actions */}
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="text-sm font-bold text-gray-600 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400 transition"
              >
                Directory
              </Link>
              <Link
                to="/blog"
                className="text-sm font-bold text-gray-600 hover:text-pink-600 dark:text-gray-300 dark:hover:text-pink-400 transition"
              >
                Blog
              </Link>
              <Link
                to="/spotlight"
                className="hidden sm:inline-flex px-3.5 py-1.5 bg-pink-100 hover:bg-pink-200 dark:bg-pink-950/40 dark:hover:bg-pink-900/60 text-pink-700 dark:text-pink-400 text-xs font-black uppercase tracking-wider rounded-xl transition"
              >
                Spotlight Services
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tool/:id" element={<ToolDetail />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
            <Route path="/spotlight" element={<Spotlight />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
          </Routes>
        </main>

        {/* Detailed Professional Footer */}
        <footer className="bg-gray-900 text-gray-400 border-t border-gray-800 pt-16 pb-12 mt-12 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            
            {/* Main Columns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Brand & Curation Thesis Column */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="bg-pink-600 text-white p-1.5 rounded-lg">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <span className="text-base font-black text-white">
                    The Pinknpark
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-gray-400 font-medium">
                  Discover the battle-tested AI tools powering the next wave of businesses.
                </p>
              </div>

              {/* Core Index Sectors Column */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Curation Sectors</h3>
                <ul className="space-y-2 text-xs font-semibold text-gray-400">
                  <li><Link to="/" className="hover:text-pink-500 transition">Autonomous AI Agents</Link></li>
                  <li><Link to="/" className="hover:text-pink-500 transition">Video Gen & Dubbing</Link></li>
                  <li><Link to="/" className="hover:text-pink-500 transition">Marketing Ops & GTM Automation</Link></li>
                </ul>
              </div>

              {/* Spotlight services packages details */}
              <div id="footer-spotlight" className="space-y-4 lg:col-span-2">
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Spotlight Services Advertising</h3>
                <p className="text-xs leading-relaxed text-gray-400 font-medium">
                  Own premium on-screen space to capture qualified buyer attention. We sell premium ad slots, category sponsors, and custom curated comparison media directement.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="bg-gray-800/50 p-3 rounded-xl border border-gray-800/80">
                    <span className="block text-[11px] font-bold text-pink-500 uppercase tracking-wide">Featured Grid Placement</span>
                    <span className="block text-[10px] text-gray-400 mt-0.5">Top of category results</span>
                  </div>
                  <div className="bg-gray-800/50 p-3 rounded-xl border border-gray-800/80">
                    <span className="block text-[11px] font-bold text-pink-500 uppercase tracking-wide">Category Sponsor</span>
                    <span className="block text-[10px] text-gray-400 mt-0.5">Direct channel ownership</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Copyright & Strategic Ratification row */}
            <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-gray-500">
              <p>© {new Date().getFullYear()} The Pinknpark. All rights reserved. Ratified Business Plan Revision 1.</p>
              <div className="flex gap-4">
                <span className="hover:text-gray-300 transition">Curated Enterprise Directory</span>
                <span>•</span>
                <span className="hover:text-gray-300 transition">Spotlight Advertising Monetization</span>
              </div>
            </div>

          </div>
        </footer>

      </div>
    </Router>
  );
}
