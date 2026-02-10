
import React, { useState } from 'react';
import { useApp } from '../store';
import { OpportunityCard } from './OpportunityCard';
import { CauseArea } from '../types';

export const Feed: React.FC = () => {
  const { opportunities, user } = useApp();
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All' 
    ? opportunities 
    : opportunities.filter(o => o.cause === filter);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, {user?.name}! 👋</h1>
        <p className="text-gray-500">Discover verified opportunities matching your skills and interests.</p>
      </div>

      {/* Filter Tags - Wrap instead of scroll */}
      <div className="flex flex-wrap gap-3 mb-8">
        {['All', ...Object.values(CauseArea)].map(cause => (
          <button
            key={cause}
            onClick={() => setFilter(cause)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              filter === cause 
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100' 
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/30'
            }`}
          >
            {cause}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(opp => (
          <OpportunityCard key={opp.id} opportunity={opp} />
        ))}
      </div>
      
      {filtered.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-search text-gray-300 text-2xl"></i>
          </div>
          <h3 className="text-lg font-semibold text-gray-900">No opportunities found</h3>
          <p className="text-gray-500">Try adjusting your filters or search keywords.</p>
        </div>
      )}
    </div>
  );
};
