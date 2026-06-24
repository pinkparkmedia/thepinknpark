import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const [stats, setStats] = useState([]);
  const [recentClicks, setRecentClicks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/login');
      return;
    }

    Promise.all([
      fetch('/api/admin/stats/clicks').then(res => res.json()),
      fetch('/api/admin/clicks').then(res => res.json())
    ])
      .then(([statsData, clicksData]) => {
        setStats(statsData);
        setRecentClicks(clicksData);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading admin data:', err);
        setLoading(false);
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  if (loading) {
    return <div className="p-10 text-center">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-bold hover:bg-gray-300 transition"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Click Stats */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-4">Click-Through Stats (Top Tools)</h2>
          <div className="space-y-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-gray-50 dark:border-gray-700 pb-2">
                <span className="font-medium">{stat.tool_name}</span>
                <span className="bg-pink-100 dark:bg-pink-900 text-pink-700 dark:text-pink-300 px-3 py-1 rounded-full text-sm font-bold">
                  {stat.click_count} clicks
                </span>
              </div>
            ))}
            {stats.length === 0 && <p className="text-gray-500">No clicks tracked yet.</p>}
          </div>
        </div>

        {/* Recent Clicks */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4 max-h-[400px] overflow-y-auto">
            {recentClicks.map((click) => (
              <div key={click.id} className="text-sm border-b border-gray-50 dark:border-gray-700 pb-2">
                <div className="flex justify-between">
                  <span className="font-bold text-pink-600">{click.tool_name}</span>
                  <span className="text-gray-400 text-xs">{new Date(click.timestamp).toLocaleString()}</span>
                </div>
                <div className="text-xs text-gray-500 truncate">Source: {click.referral_source}</div>
              </div>
            ))}
            {recentClicks.length === 0 && <p className="text-gray-500">No recent activity.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
