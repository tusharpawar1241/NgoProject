
import React, { useState } from 'react';
import { useApp } from '../store';

export const NGOApplicants: React.FC = () => {
  const { applications, setApplications, opportunities, user } = useApp();
  const [filter, setFilter] = useState<string>('All');

  const updateAppStatus = (appId: string, status: 'ACCEPTED' | 'REJECTED') => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status } : a));
  };

  const ngoOpportunityIds = new Set(
    opportunities.filter(o => o.ngoId === user?.id).map(o => o.id)
  );
  const ngoApplications = applications.filter(app => ngoOpportunityIds.has(app.opportunityId));
  const filteredApps = filter === 'All'
    ? ngoApplications
    : ngoApplications.filter(a => a.status === filter);

  return (
    <div className="max-w-6xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Volunteer Applicants</h1>
          <p className="text-gray-500">Review and manage individuals who want to contribute to your projects.</p>
        </div>
        
        <div className="flex bg-white border border-gray-200 p-1 rounded-xl shadow-sm">
          {['All', 'PENDING', 'ACCEPTED', 'REJECTED'].map((s) => (
            <button 
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === s ? 'bg-indigo-600 text-white' : 'text-gray-500 hover:text-indigo-600'
              }`}
            >
              {s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm">
        {filteredApps.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {filteredApps.map(app => {
              const opp = opportunities.find(o => o.id === app.opportunityId);
              return (
                <div key={app.id} className="p-6 hover:bg-gray-50/50 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-lg">
                      {app.volunteerName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{app.volunteerName}</h3>
                      <p className="text-sm text-gray-500 mb-1">Applied for: <span className="text-indigo-600 font-semibold">{opp?.title}</span></p>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Submitted {app.appliedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {app.status === 'PENDING' ? (
                      <>
                        <button 
                          onClick={() => updateAppStatus(app.id, 'REJECTED')}
                          className="px-6 py-2 border border-red-100 text-red-600 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors"
                        >
                          Decline
                        </button>
                        <button 
                          onClick={() => updateAppStatus(app.id, 'ACCEPTED')}
                          className="px-6 py-2 bg-green-600 text-white rounded-xl text-sm font-bold hover:bg-green-700 shadow-lg shadow-green-100 transition-all"
                        >
                          Approve
                        </button>
                      </>
                    ) : (
                      <div className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 ${
                        app.status === 'ACCEPTED' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                      }`}>
                        <i className={`fas ${app.status === 'ACCEPTED' ? 'fa-check-circle' : 'fa-times-circle'}`}></i>
                        {app.status}
                      </div>
                    )}
                    <button className="p-2 text-gray-400 hover:text-indigo-600">
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="fas fa-user-clock text-3xl text-gray-200"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No applications found</h3>
            <p className="text-gray-500">When volunteers apply for your opportunities, they will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};
