import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [tools, setTools] = useState([]);
  const [spotlights, setSpotlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter and Sort states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'name-asc', 'name-desc'

  useEffect(() => {
    Promise.all([
      fetch('/api/tools').then(res => {
        if (!res.ok) throw new Error('Failed to fetch tools');
        return res.json();
      }),
      fetch('/api/spotlight').then(res => {
        if (!res.ok) throw new Error('Failed to fetch spotlights');
        return res.json();
      })
    ])
      .then(([toolsData, spotlightData]) => {
        setTools(toolsData);
        setSpotlights(spotlightData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading data:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter tools based on category and search query
  const filteredTools = tools.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      tool.name.toLowerCase().includes(searchLower) ||
      (tool.company && tool.company.toLowerCase().includes(searchLower)) ||
      tool.category.toLowerCase().includes(searchLower) ||
      (tool.description && tool.description.toLowerCase().includes(searchLower));

    return matchesCategory && matchesSearch;
  });

  // Sort tools
  const sortedTools = [...filteredTools].sort((a, b) => {
    if (sortBy === 'name-asc') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'name-desc') {
      return b.name.localeCompare(a.name);
    }
    // Default: 'newest' (ID descending)
    return b.id - a.id;
  });

  // Filter spotlights based on active category
  const filteredSpotlights = spotlights.filter(slot => {
    return activeCategory === 'All' || slot.category === activeCategory;
  });

  const trackClick = async (data) => {
    try {
      await fetch('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool_id: data.tool_id,
          tool_name: data.tool_name,
          affiliate_url: data.affiliate_url,
          referrer: data.referral_source
        })
      });
    } catch (error) {
      console.error('Tracking failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-800 p-6 rounded-lg text-center my-10 max-w-xl mx-auto border border-red-200">
        <h3 className="text-lg font-bold mb-2">Error Loading AI Directory</h3>
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  // Dynamically extract categories from verified tools
  const categories = ['All', ...Array.from(new Set(tools.map(tool => tool.category))).filter(Boolean)];

  return (
    <div className="space-y-8">
      {/* Hero Intro */}
      <div className="text-center max-w-3xl mx-auto space-y-4 py-6">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Verified <span className="text-pink-600 dark:text-pink-500">AI Index</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 font-medium">
          A high-utility, expert-curated B2B directory cutting through the artificial noise.
          Compare top-tier enterprise AI tools with transparent pricing, features, and direct insights.
        </p>
      </div>

      {/* Control Panel: Search, Category Tabs, Sort */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 space-y-6">
        {/* Search & Sort Row */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search tools, features, use cases..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <label className="text-sm font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-auto border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-900 px-4 py-2.5 text-gray-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
            >
              <option value="newest">Newest Added</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 border-t border-gray-100 dark:border-gray-700 pt-5">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setSearchQuery('');
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-pink-600 text-white shadow-md shadow-pink-500/20'
                    : 'bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Spotlight Services (Featured/Premium Directly Integrated) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 rounded-full bg-pink-600 animate-ping"></span>
          <h2 className="text-lg font-extrabold uppercase tracking-widest text-pink-600 dark:text-pink-400">
            Spotlight Features
          </h2>
        </div>

        {filteredSpotlights.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSpotlights.map((slot) => (
              <a
                key={slot.id}
                href={slot.advertiser_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackClick({
                  tool_id: slot.id,
                  tool_name: slot.advertiser_name,
                  affiliate_url: slot.advertiser_url,
                  referral_source: 'spotlight'
                })}
                className="group relative bg-gradient-to-br from-pink-50 to-white dark:from-pink-950/20 dark:to-gray-800/80 border-2 border-pink-200 dark:border-pink-900/60 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-pink-300 dark:hover:border-pink-800 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Spotlight Badge */}
                <div className="absolute top-4 right-4 bg-pink-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                  {slot.slot_type}
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="bg-white dark:bg-gray-900 p-2 rounded-xl shadow-sm border border-pink-100 dark:border-pink-950">
                      <img
                        src={slot.logo_url || "https://cdn.iconfinder.com/data/icons/lucide/24/sparkles-512.png"}
                        alt={slot.advertiser_name}
                        className="h-10 w-10 object-contain"
                        onError={(e) => { e.target.src = "https://cdn.iconfinder.com/data/icons/lucide/24/sparkles-512.png"; }}
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                        {slot.advertiser_name}
                      </h3>
                      <span className="inline-block bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 text-[11px] font-bold px-2 py-0.5 rounded-md mt-1">
                        {slot.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                    Industry leader in high-ROI {slot.category} automation. Experience enterprise-grade scaling and top-tier capabilities directly.
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-pink-100 dark:border-pink-950/40 flex items-center justify-between">
                  <span className="text-xs text-pink-600 dark:text-pink-400 font-extrabold tracking-wide uppercase">
                    Partner Placement ↗
                  </span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white group-hover:translate-x-1 transition-transform">
                    Visit Site ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          /* Premium Placeholders ("Coming Soon" Ad inventory slots) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="mailto:partners@pinknpark.com?subject=Claim%20Spotlight%20Featured%20Placement"
              className="group relative bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:border-pink-400 dark:hover:border-pink-900 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-900 text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200/50 dark:border-gray-700">
                Ad Available
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="bg-pink-50 dark:bg-pink-950/20 p-2.5 rounded-xl text-pink-600 dark:text-pink-400">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                      Your Brand Here
                    </h3>
                    <span className="inline-block text-[11px] font-bold text-gray-400 mt-0.5">
                      {activeCategory === 'All' ? 'Global Featured Placement' : `${activeCategory} Slot`}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                  Capture attention from 10k+ verified enterprise buyers, freelancers, and GTM managers actively evaluating tools.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
                <span className="text-xs text-pink-600 dark:text-pink-400 font-extrabold tracking-wide uppercase">
                  From $299/mo
                </span>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:translate-x-1 transition-transform">
                  Book Slot ↗
                </span>
              </div>
            </a>

            <a
              href="mailto:partners@pinknpark.com?subject=Exclusive%20Category%20Sponsor%20Inquiry"
              className="group relative bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:border-pink-400 dark:hover:border-pink-900 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-900 text-gray-500 dark:text-gray-400 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200/50 dark:border-gray-700">
                Exclusive Sponsor
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="bg-pink-50 dark:bg-pink-950/20 p-2.5 rounded-xl text-pink-600 dark:text-pink-400">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
                      Category Takeover
                    </h3>
                    <span className="inline-block text-[11px] font-bold text-gray-400 mt-0.5">
                      {activeCategory === 'All' ? 'Global Placement' : `${activeCategory} Banner`}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                  Become the exclusive enterprise partner recommendation. Maximize click-outs and affiliate retention.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700/50 flex items-center justify-between">
                <span className="text-xs text-pink-600 dark:text-pink-400 font-extrabold tracking-wide uppercase">
                  From $499/mo
                </span>
                <span className="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:translate-x-1 transition-transform">
                  Inquire Now ↗
                </span>
              </div>
            </a>

            <div
              className="relative bg-gray-50 dark:bg-gray-800/40 border-2 border-dashed border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div className="absolute top-4 right-4 bg-gray-100 dark:bg-gray-900 text-gray-400 dark:text-gray-500 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200/20">
                Coming Soon
              </div>

              <div className="space-y-4 opacity-60">
                <div className="flex items-center gap-3.5">
                  <div className="bg-gray-100 dark:bg-gray-900 p-2.5 rounded-xl text-gray-400 dark:text-gray-500">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-400 dark:text-gray-500">
                      Comparison Media
                    </h3>
                    <span className="inline-block text-[11px] font-bold text-gray-400 mt-0.5">
                      Sponsored Video Slot
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed font-medium">
                  Professional feature reviews and visual walkthrough comparison clips of enterprise workflows.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-800/50 flex items-center justify-between opacity-60">
                <span className="text-xs text-gray-400 dark:text-gray-500 font-extrabold tracking-wide uppercase">
                  Locked
                </span>
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500">
                  Coming Soon ↗
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Directory Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3">
          <h2 className="text-xl font-extrabold text-gray-900 dark:text-white">
            {activeCategory === 'All' ? 'All Verified Tools' : activeCategory}
            <span className="ml-2 text-sm font-medium text-gray-500">
              ({sortedTools.length} tools verified)
            </span>
          </h2>
        </div>

        {sortedTools.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 max-w-lg mx-auto p-6">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">No tools found</h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              We couldn't find any verified AI tools matching "{searchQuery}" in this category.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('All'); }}
              className="mt-4 px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold rounded-xl shadow-sm transition"
            >
              Clear Search & Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedTools.map((tool) => {
              // Parse features if stored as JSON string
              let parsedFeatures = [];
              try {
                parsedFeatures = typeof tool.features === 'string' ? JSON.parse(tool.features) : tool.features || [];
              } catch (e) {
                parsedFeatures = [];
              }

              return (
                <div
                  key={tool.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700/80 p-6 hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-600 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Badge & Pricing Row */}
                    <div className="flex justify-between items-center gap-2">
                      <span className="bg-pink-50 dark:bg-pink-950/30 text-pink-700 dark:text-pink-400 text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                        {tool.category}
                      </span>
                      <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 px-2 py-0.5 rounded-md truncate max-w-[150px]">
                        {tool.pricing}
                      </span>
                    </div>

                    {/* Logo & Name */}
                    <div className="flex items-center gap-3">
                      <div className="bg-gray-50 dark:bg-gray-900 p-2 rounded-xl border border-gray-100 dark:border-gray-700/50">
                        <img
                          src={tool.logo_url || "https://cdn.iconfinder.com/data/icons/lucide/24/cpu-512.png"}
                          alt={tool.name}
                          className="h-10 w-10 object-contain"
                          onError={(e) => { e.target.src = "https://cdn.iconfinder.com/data/icons/lucide/24/cpu-512.png"; }}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {tool.name}
                        </h3>
                        {tool.company && (
                          <span className="text-xs text-gray-400 font-medium">by {tool.company}</span>
                        )}
                      </div>
                    </div>

                    {/* Description Excerpt */}
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 leading-relaxed">
                      {tool.description}
                    </p>

                    {/* Micro Features Badges */}
                    {parsedFeatures.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {parsedFeatures.slice(0, 3).map((feat, index) => (
                          <span
                            key={index}
                            className="bg-gray-50 dark:bg-gray-900/60 text-gray-500 dark:text-gray-400 text-[10px] font-bold px-2 py-0.5 rounded-md border border-gray-100 dark:border-gray-700/40"
                          >
                            {feat}
                          </span>
                        ))}
                        {parsedFeatures.length > 3 && (
                          <span className="text-[10px] font-extrabold text-pink-600 dark:text-pink-400 pl-1 self-center">
                            +{parsedFeatures.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Dual CTA Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-6 pt-4 border-t border-gray-50 dark:border-gray-700/50">
                    <Link
                      to={`/tool/${tool.id}`}
                      className="w-full text-center px-3 py-2 bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm font-bold rounded-xl border border-gray-200/50 dark:border-gray-700 transition"
                    >
                      Details
                    </Link>
                    <a
                      href={tool.affiliate_url || tool.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackClick({
                        tool_id: tool.id,
                        tool_name: tool.name,
                        affiliate_url: tool.affiliate_url || tool.website_url,
                        referral_source: 'home_grid'
                      })}
                      className="w-full text-center px-3 py-2 bg-pink-600 hover:bg-pink-700 text-white text-sm font-bold rounded-xl shadow-sm shadow-pink-500/10 transition"
                    >
                      Visit ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
