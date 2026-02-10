
import React from 'react';
import { useApp } from '../store';

export const NGODashboard: React.FC = () => {
  const { user, opportunities, applications } = useApp();
  
  const ngoOpportunities = opportunities.filter(o => o.ngoId === user?.id);
  const ngoOppIds = new Set(ngoOpportunities.map(o => o.id));
  
  // Only count applications for this NGO's opportunities
  const ngoApplications = applications.filter(a => ngoOppIds.has(a.opportunityId));
  
  const pendingCount = ngoApplications.filter(a => a.status === 'PENDING').length;
  const acceptedCount = ngoApplications.filter(a => a.status === 'ACCEPTED').length;
  
  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      {!user?.isVerified && (
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
            <i className="fas fa-shield-alt text-xl"></i>
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-amber-900 text-sm">Verification in Progress</h3>
            <p className="text-amber-700 text-xs">Your organization is currently being reviewed. Some features may be limited.</p>
          </div>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'Verification Status' }))}
            className="px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-lg hover:bg-amber-700 transition-colors"
          >
            Check Status
          </button>
        </div>
      )}

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Impact Dashboard</h1>
          <p className="text-gray-500 text-sm">Overview of your organization's social reach and engagement.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Active Listings', count: ngoOpportunities.length, icon: 'fa-briefcase', color: 'bg-blue-500' },
          { label: 'Pending Apps', count: pendingCount, icon: 'fa-clock', color: 'bg-amber-500' },
          { label: 'Engaged Volunteers', count: acceptedCount, icon: 'fa-user-check', color: 'bg-green-500' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-[2rem] border border-gray-100 flex items-center gap-5 shadow-sm">
            <div className={`w-14 h-14 ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg opacity-90`}>
              <i className={`fas ${stat.icon} text-2xl`}></i>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-3xl font-black text-gray-900">{stat.count}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm mb-8">
        <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center">
          <h2 className="font-bold text-gray-900 text-lg">Your Listings</h2>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'Post Opportunity' }))}
            className="text-indigo-600 font-bold text-sm hover:underline"
          >
            Add New
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50 bg-gray-50/50">
                <th className="px-8 py-4">Title</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Applicants</th>
                <th className="px-8 py-4">Impact Field</th>
                <th className="px-8 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {ngoOpportunities.map(opp => (
                <tr key={opp.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-8 py-5 font-bold text-gray-900">{opp.title}</td>
                  <td className="px-8 py-5">
                    <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-black rounded-md uppercase">Active</span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[8px] font-bold text-gray-500">
                          {i}
                        </div>
                      ))}
                      {opp.applicantsCount > 3 && <div className="w-6 h-6 rounded-full bg-indigo-50 border-2 border-white flex items-center justify-center text-[8px] font-bold text-indigo-600">+{opp.applicantsCount - 3}</div>}
                    </div>
                  </td>
                  <td className="px-8 py-5 text-gray-500 font-medium">{opp.cause}</td>
                  <td className="px-8 py-5">
                    <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <i className="fas fa-edit"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {ngoOpportunities.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-10 text-center text-gray-400 font-medium italic">
                    You haven't posted any opportunities yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
