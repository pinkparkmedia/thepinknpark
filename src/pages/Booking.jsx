import React, { useState } from 'react';

const PACKAGES = [
  {
    id: 'featured-grid',
    name: 'Featured Grid Placement',
    price: '$299/mo',
    description: 'Capture attention at the top of category results. Includes high-visibility badge and priority indexing.',
    features: ['Top 3 placement in category', 'Exclusive "Featured" badge', 'Enhanced click tracking', 'Direct B2B lead generation']
  },
  {
    id: 'category-sponsor',
    name: 'Category Takeover',
    price: '$499/mo',
    description: 'Own a specific category exclusively. Your tool is highlighted as the primary recommendation for that sector.',
    features: ['Exclusive category header banner', 'Primary "Recommended" status', 'Monthly performance audit', 'SEO content feature']
  },
  {
    id: 'comparison-media',
    name: 'Premium Spotlight Media',
    price: '$799/mo',
    description: 'A dedicated video walkthrough and professional review of your tool integrated into the directory.',
    features: ['Custom video walkthrough', 'Professional editor review', 'Social media distribution', 'Permanent "Verified Choice" award']
  }
];

export default function Booking() {
  const [selectedPackage, setSelectedPackage] = useState(PACKAGES[0].id);
  const [formState, setFormState] = useState({
    companyName: '',
    contactEmail: '',
    websiteUrl: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send an email or save to DB
    console.log('Booking Request:', { package: selectedPackage, ...formState });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center space-y-6">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-10 rounded-3xl border border-emerald-100 dark:border-emerald-800">
          <div className="bg-emerald-500 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-emerald-900 dark:text-emerald-300">Request Received!</h2>
          <p className="text-emerald-700 dark:text-emerald-400 font-medium mt-4">
            Our team will review your application and reach out within 24 hours to finalize your Spotlight placement.
          </p>
        </div>
        <button 
          onClick={() => window.location.href = '/'}
          className="px-8 py-3 bg-gray-900 text-white font-bold rounded-xl"
        >
          Return to Directory
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12 py-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-black tracking-tight">
          Claim Your <span className="text-pink-600">Spotlight</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto font-medium">
          Connect your AI tool directly with 10k+ verified enterprise buyers, agency owners, and GTM managers actively evaluating new tech.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PACKAGES.map((pkg) => (
          <div 
            key={pkg.id}
            onClick={() => setSelectedPackage(pkg.id)}
            className={`relative p-6 rounded-3xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
              selectedPackage === pkg.id 
              ? 'border-pink-500 bg-pink-50/30 dark:bg-pink-900/10 shadow-lg shadow-pink-500/10' 
              : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-800 hover:border-gray-200'
            }`}
          >
            {selectedPackage === pkg.id && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-pink-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full">
                Selected
              </div>
            )}
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <span className="text-pink-600 font-black">{pkg.price}</span>
              </div>
              <p className="text-sm text-gray-500 font-medium">{pkg.description}</p>
              <ul className="space-y-2">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="text-xs flex items-center gap-2 font-semibold">
                    <svg className="h-3 w-3 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 dark:bg-gray-900/50 p-8 rounded-3xl border border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Booking Request Form</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Company Name</label>
            <input 
              required
              type="text" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-pink-500 outline-none transition"
              placeholder="e.g. Nexus AI"
              value={formState.companyName}
              onChange={(e) => setFormState({...formState, companyName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Contact Email</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-pink-500 outline-none transition"
              placeholder="founder@nexus.ai"
              value={formState.contactEmail}
              onChange={(e) => setFormState({...formState, contactEmail: e.target.value})}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Tool / Website URL</label>
            <input 
              required
              type="url" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-pink-500 outline-none transition"
              placeholder="https://nexus.ai"
              value={formState.websiteUrl}
              onChange={(e) => setFormState({...formState, websiteUrl: e.target.value})}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-bold text-gray-600 dark:text-gray-400">Additional Message / Goals</label>
            <textarea 
              rows="4"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-pink-500 outline-none transition"
              placeholder="Tell us about your tool and your ideal customer profile..."
              value={formState.message}
              onChange={(e) => setFormState({...formState, message: e.target.value})}
            ></textarea>
          </div>
          <div className="md:col-span-2 pt-4">
            <button 
              type="submit"
              className="w-full py-4 bg-pink-600 hover:bg-pink-700 text-white font-black rounded-xl shadow-lg shadow-pink-500/20 transition-all duration-200"
            >
              Submit Booking Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
