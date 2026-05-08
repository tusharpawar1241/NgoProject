
import React from 'react';
import { useApp } from '../store';

export const MyApplications: React.FC = () => {
  const { applications, opportunities, user } = useApp();

  // Helper to get opportunity details
  const getOpp = (id: string) => opportunities.find(o => o.id === id);

  const myApplications = applications.filter(app => app.volunteerId === user?.id);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Applications</h1>
        <p className="text-gray-500">Track the status of your volunteer applications.</p>
      </div>

      <div className="space-y-4">
        {myApplications.length > 0 ? (
          myApplications.map(app => {
            const opp = getOpp(app.opportunityId);
            if (!opp) return null;

            const statusStyles = {
              PENDING: 'bg-amber-50 text-amber-700 border-amber-100',
              ACCEPTED: 'bg-green-50 text-green-700 border-green-100',
              REJECTED: 'bg-red-50 text-red-700 border-red-100',
            };

            return (
              <div key={app.id} className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <img 
                    src={opp.ngoLogo || `https://ui-avatars.com/api/?name=${encodeURIComponent(opp.ngoName)}&background=random`} 
                    alt={opp.ngoName} 
                    className="w-12 h-12 rounded-xl object-cover border border-gray-50"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{opp.title}</h3>
                    <p className="text-sm text-gray-500 font-medium">{opp.ngoName}</p>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-bold">Applied on {app.appliedAt}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold border ${statusStyles[app.status]}`}>
                    {app.status}
                  </span>
                  <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                    <i className="fas fa-chevron-right"></i>
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
              <i className="fas fa-file-alt text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-gray-900">No applications yet</h3>
            <p className="text-gray-500 mb-6">Start applying for opportunities to see them here.</p>
            <button 
              onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'Feed' }))}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              Explore Feed
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
