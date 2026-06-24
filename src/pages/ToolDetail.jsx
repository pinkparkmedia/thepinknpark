import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ToolDetail() {
  const { id } = useParams();
  const [tool, setTool] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/tools/${id}`)
      .then(res => {
        if (!res.ok) {
          if (res.status === 404) throw new Error('Tool not found');
          throw new Error('Failed to load tool details');
        }
        return res.json();
      })
      .then(data => {
        setTool(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching tool details:', err);
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  useEffect(() => {
    if (tool) {
      document.title = tool.seo_title || `${tool.name} - Verified AI Index`;
    }
  }, [tool]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  if (error || !tool) {
    return (
      <div className="max-w-xl mx-auto my-16 text-center space-y-6">
        <div className="bg-red-50 text-red-800 p-8 rounded-2xl border border-red-100">
          <svg className="mx-auto h-12 w-12 text-red-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h3 className="text-xl font-bold mb-2">Error Loading Tool Profile</h3>
          <p className="text-sm font-medium">{error || 'Something went wrong'}</p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition shadow-sm"
        >
          ← Back to Verified Directory
        </Link>
      </div>
    );
  }

  // Parse features safely
  let parsedFeatures = [];
  try {
    parsedFeatures = typeof tool.features === 'string' ? JSON.parse(tool.features) : tool.features || [];
  } catch (e) {
    parsedFeatures = [];
  }

  // Parse Pros safely
  let parsedPros = [];
  try {
    parsedPros = typeof tool.pros === 'string' ? JSON.parse(tool.pros) : tool.pros || [];
  } catch (e) {
    parsedPros = [];
  }

  // Parse Cons safely
  let parsedCons = [];
  try {
    parsedCons = typeof tool.cons === 'string' ? JSON.parse(tool.cons) : tool.cons || [];
  } catch (e) {
    parsedCons = [];
  }

  // Parse Tags safely
  let parsedTags = [];
  try {
    parsedTags = typeof tool.category_tags === 'string' ? JSON.parse(tool.category_tags) : tool.category_tags || [];
  } catch (e) {
    parsedTags = [];
  }

  // Business Impact / ROI advice depending on category
  const getBusinessImpact = (category) => {
    switch (category) {
      case 'Autonomous Agents':
        return {
          title: 'Workforce Efficiency & Automation ROI',
          bullets: [
            'Operational Scale: Deploy 24/7 autonomous workers to manage content, research, and support tickets on autopilot.',
            'Cost Efficiency: Reduce manual task overhead by up to 60%, allowing core personnel to focus on client acquisition and strategy.',
            'Integration Ease: Standard frameworks adapt directly into your existing slack, email, and internal CRM stacks.'
          ]
        };
      case 'Video Gen':
        return {
          title: 'Creative Scaling & Video ROI',
          bullets: [
            'Production Speed: Shorten VFX and multi-language spokesperson generation workflows from weeks to literal minutes.',
            'Localization Potential: Clone voices and translate video streams into dozens of languages to unlock international GTM instantly.',
            'Budget Friendly: Eliminate expensive recording studios, casting, and re-shoot costs with on-demand digital avatars.'
          ]
        };
      case 'Marketing Ops':
        return {
          title: 'Campaign Pipeline & Content ROI',
          bullets: [
            'Velocity and Volume: Instantly spin up high-converting, SEO-optimized copy at scale while remaining fully on-brand.',
            'Conversion Uplift: Smart semantic analyzing features ensure content aligns with commercial user intent.',
            'SEO Optimization: Built-in keyword mapping keeps search visibility high and advertising spend low.'
          ]
        };
      default:
        return {
          title: 'Strategic B2B Implementation ROI',
          bullets: [
            'Competitive Leverage: Deploy state-of-the-art automation to outperform legacy agency operational margins.',
            'Durable Integration: Direct custom parameters fit neatly into your existing enterprise cloud setups.'
          ]
        };
    }
  };

  const impact = getBusinessImpact(tool.category);

  const trackClick = async () => {
    try {
      await fetch('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tool_id: tool.id,
          tool_name: tool.name,
          affiliate_url: tool.affiliate_url || tool.website_url,
          referral_source: 'tool_detail'
        })
      });
    } catch (error) {
      console.error('Tracking failed:', error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6">
      {/* Back button */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 transition"
        >
          ← Back to Verified Directory
        </Link>
      </div>

      {/* Tool Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
        {/* Banner accent */}
        <div className="h-4 bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500"></div>

        <div className="p-8 space-y-8">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="bg-gray-50 dark:bg-gray-900 p-3 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm flex-shrink-0">
                <img
                  src={tool.logo_url || "https://cdn.iconfinder.com/data/icons/lucide/24/cpu-512.png"}
                  alt={tool.name}
                  className="h-16 w-16 object-contain"
                  onError={(e) => { e.target.src = "https://cdn.iconfinder.com/data/icons/lucide/24/cpu-512.png"; }}
                />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                    {tool.name}
                  </h1>
                  <span className="bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-400 text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-pink-100 dark:border-pink-900/40">
                    {tool.category}
                  </span>
                </div>
                {tool.company && (
                  <p className="text-sm text-gray-400 font-semibold">Created by {tool.company}</p>
                )}
                {/* Category tags */}
                {parsedTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {parsedTags.map((tag, idx) => (
                      <span key={idx} className="bg-gray-50 dark:bg-gray-900 text-gray-500 dark:text-gray-400 text-[10px] font-bold px-2 py-0.5 rounded-md border border-gray-100 dark:border-gray-700/40">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Price Badge */}
            <div className="bg-gray-50 dark:bg-gray-900 px-5 py-3 rounded-xl border border-gray-100 dark:border-gray-700/60 text-right w-full md:w-auto">
              <span className="block text-xs font-black text-gray-400 uppercase tracking-wide">Pricing Model</span>
              <span className="text-lg font-extrabold text-gray-900 dark:text-white mt-1 block">
                {tool.pricing}
              </span>
            </div>
          </div>

          {/* Description Block */}
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-gray-900 dark:text-white border-b border-gray-50 dark:border-gray-700 pb-2">
              Our Curated Review
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg leading-relaxed font-medium">
              {tool.description}
            </p>
          </div>

          {/* Key Features Bullet List */}
          {parsedFeatures.length > 0 && (
            <div className="space-y-4 pt-4">
              <h3 className="text-lg font-extrabold text-gray-900 dark:text-white">Verified Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {parsedFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700/40 rounded-xl"
                  >
                    <span className="flex-shrink-0 text-pink-600 dark:text-pink-400 mt-0.5">
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Pros & Cons Section */}
          {(parsedPros.length > 0 || parsedCons.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {parsedPros.length > 0 && (
                <div className="bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl p-6">
                  <h3 className="text-lg font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-2 mb-4">
                    <svg className="h-5 w-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pros
                  </h3>
                  <ul className="space-y-2.5">
                    {parsedPros.map((pro, index) => (
                      <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-500 mt-0.5">•</span>
                        <span className="font-medium">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {parsedCons.length > 0 && (
                <div className="bg-rose-50/40 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-900/40 rounded-2xl p-6">
                  <h3 className="text-lg font-extrabold text-rose-800 dark:text-rose-300 flex items-center gap-2 mb-4">
                    <svg className="h-5 w-5 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Cons
                  </h3>
                  <ul className="space-y-2.5">
                    {parsedCons.map((con, index) => (
                      <li key={index} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                        <span className="text-rose-500 mt-0.5">•</span>
                        <span className="font-medium">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Comparison CTA */}
          {tool.comparison_cta && (
            <div className="bg-amber-50/30 dark:bg-amber-950/10 border border-amber-100 dark:border-amber-900/40 rounded-2xl p-6 space-y-3">
              <h3 className="text-lg font-extrabold text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Comparison & Best Use Case
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                {tool.comparison_cta}
              </p>
            </div>
          )}

          {/* Business Impact ROI */}
          <div className="bg-pink-50/50 dark:bg-pink-950/10 border border-pink-100 dark:border-pink-900/40 rounded-2xl p-6 space-y-4">
            <h3 className="text-md font-black text-pink-800 dark:text-pink-300 uppercase tracking-wider flex items-center gap-2">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              {impact.title}
            </h3>
            <ul className="space-y-3">
              {impact.bullets.map((bullet, idx) => {
                const [title, desc] = bullet.split(': ');
                return (
                  <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                    <strong className="text-gray-900 dark:text-white font-bold">{title}:</strong> {desc}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Main Action Affiliate Section */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-gray-900 dark:bg-black p-6 rounded-2xl mt-8">
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="text-lg font-bold text-white">Deploy this tool today</h3>
              <p className="text-xs text-gray-400 font-medium">
                Clicking the button below uses our verified affiliate link. This directly supports our curated index.
              </p>
            </div>
            <a
              href={tool.affiliate_url || tool.website_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackClick}
              className="w-full sm:w-auto px-8 py-3.5 bg-pink-600 hover:bg-pink-500 text-white font-black text-center rounded-xl shadow-lg shadow-pink-500/20 transition-all hover:scale-[1.02] duration-200"
            >
              Visit Vendor Website ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
