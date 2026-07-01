import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [tools, setTools] = useState([]);
  const [spotlightRequests, setSpotlightRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('stats'); // 'stats', 'tools', 'spotlight'
  const [editingTool, setEditingTool] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin') === 'true';
    if (!isAdmin) {
      navigate('/login');
      return;
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, toolsRes, spotlightRes] = await Promise.all([
        fetch('/api/admin/stats'),
        fetch('/api/admin/tools'),
        fetch('/api/admin/spotlight')
      ]);
      
      const statsData = await statsRes.json();
      const toolsData = await toolsRes.json();
      const spotlightData = await spotlightRes.json();

      setStats(statsData);
      setTools(toolsData);
      setSpotlightRequests(spotlightData);
    } catch (err) {
      console.error('Error loading admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const handleDeleteTool = async (id) => {
    if (!window.confirm('Are you sure you want to delete this tool?')) return;
    try {
      await fetch(`/api/admin/tools/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleUpdateTool = async (e) => {
    e.preventDefault();
    const method = editingTool.id ? 'PUT' : 'POST';
    const url = editingTool.id ? `/api/admin/tools/${editingTool.id}` : '/api/admin/tools';
    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingTool)
      });
      if (res.ok) {
        setEditingTool(null);
        fetchData();
      }
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  if (loading && !stats) {
    return <div className="p-10 text-center">Loading Admin Dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-4">
          <button onClick={fetchData} className="text-sm text-pink-600 font-bold">Refresh Data</button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg font-bold hover:bg-gray-300 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
        {['stats', 'tools', 'spotlight'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-bold text-sm capitalize transition-colors ${
              activeTab === tab 
              ? 'border-b-2 border-pink-500 text-pink-600' 
              : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'stats' && stats && (
        <div className="space-y-8">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-gray-400 uppercase">Total Click-outs</span>
              <div className="text-3xl font-black text-pink-600">{stats.total}</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-gray-400 uppercase">Clicks Today</span>
              <div className="text-3xl font-black text-emerald-500">{stats.today}</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-gray-400 uppercase">This Week</span>
              <div className="text-3xl font-black text-blue-500">{stats.thisWeek}</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <span className="text-xs font-bold text-gray-400 uppercase">This Month</span>
              <div className="text-3xl font-black text-purple-500">{stats.thisMonth}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Clicks By Tool */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-bold mb-4">Top 10 Tools (Clicks)</h2>
              <div className="space-y-3">
                {stats.byTool.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="font-medium">{item.tool_name}</span>
                    <span className="bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 px-2 py-0.5 rounded-full font-bold">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools By Category */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Tools Inventory</h2>
                <span className="text-xs font-bold text-gray-400">{tools.length} Total</span>
              </div>
              <div className="space-y-3">
                {stats.toolsByCategory.map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="font-medium">{item.category}</span>
                    <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full font-bold">{item.count} tools</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Additions */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 md:col-span-2">
              <h2 className="text-xl font-bold mb-4">Recent Additions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {tools.slice(0, 6).map((tool) => (
                  <div key={tool.id} className="p-3 bg-gray-50 dark:bg-gray-900 rounded-xl flex justify-between items-center">
                    <span className="font-bold text-sm truncate">{tool.name}</span>
                    <span className="text-[10px] text-gray-400">{new Date(tool.created_at).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tools' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">Manage Directory Tools</h2>
            <button 
              onClick={() => setEditingTool({ name: '', company: '', category: 'Autonomous Agents', description: '', features: [], pricing: '', website_url: '', affiliate_url: '', logo_url: '', status: 'active' })}
              className="px-4 py-2 bg-pink-600 text-white rounded-lg font-bold hover:bg-pink-700 transition shadow-sm"
            >
              + Add New Tool
            </button>
          </div>
          <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-900/50 text-xs font-bold text-gray-400 uppercase">
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Affiliate URL</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {tools.map((tool) => (
                  <tr key={tool.id} className="border-t border-gray-50 dark:border-gray-700/50">
                    <td className="p-4 font-bold">{tool.name}</td>
                    <td className="p-4">{tool.category}</td>
                    <td className="p-4 max-w-xs truncate text-xs text-blue-500">{tool.affiliate_url}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                        tool.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {tool.status}
                      </span>
                    </td>
                    <td className="p-4 space-x-2">
                      <button 
                        onClick={() => setEditingTool(tool)}
                        className="text-pink-600 hover:underline font-bold"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteTool(tool.id)}
                        className="text-red-500 hover:underline font-bold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'spotlight' && (
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Spotlight Booking Requests</h2>
          <div className="grid grid-cols-1 gap-4">
            {spotlightRequests.map((req) => (
              <div key={req.id} className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold">{req.company_name}</h3>
                    <span className="bg-pink-100 text-pink-700 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                      {req.package_selection}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Contact: {req.contact_email}</p>
                  <p className="text-sm text-gray-500 font-medium">Website: <a href={req.website_url} className="text-blue-500 underline">{req.website_url}</a></p>
                  <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl text-xs text-gray-600 dark:text-gray-300 italic">
                    "{req.message}"
                  </div>
                </div>
                <div className="text-right flex flex-col justify-between">
                  <span className="text-xs text-gray-400">{new Date(req.created_at).toLocaleString()}</span>
                  <button className="mt-4 px-4 py-2 bg-pink-600 text-white rounded-lg text-sm font-bold">
                    Mark as Handled
                  </button>
                </div>
              </div>
            ))}
            {spotlightRequests.length === 0 && <p className="text-center py-10 text-gray-500">No requests yet.</p>}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingTool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
              <h2 className="text-xl font-bold">Edit Tool: {editingTool.name}</h2>
              <button onClick={() => setEditingTool(null)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <form onSubmit={handleUpdateTool} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400">Name</label>
                  <input 
                    className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                    value={editingTool.name}
                    onChange={(e) => setEditingTool({...editingTool, name: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400">Pricing</label>
                  <input 
                    className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                    value={editingTool.pricing}
                    onChange={(e) => setEditingTool({...editingTool, pricing: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Affiliate URL</label>
                <input 
                  className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                  value={editingTool.affiliate_url}
                  onChange={(e) => setEditingTool({...editingTool, affiliate_url: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Description</label>
                <textarea 
                  rows="3"
                  className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                  value={editingTool.description}
                  onChange={(e) => setEditingTool({...editingTool, description: e.target.value})}
                ></textarea>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400">Status</label>
                <select 
                  className="w-full p-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900"
                  value={editingTool.status}
                  onChange={(e) => setEditingTool({...editingTool, status: e.target.value})}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <button type="submit" className="w-full py-3 bg-pink-600 text-white rounded-xl font-bold">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
