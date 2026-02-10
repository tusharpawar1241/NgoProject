
import React, { useState } from 'react';
import { useApp } from '../store';
import { UserRole, CauseArea } from '../types';
import { MOCK_CONTRIBUTIONS, MOCK_VOLUNTEER_IMPACT } from '../constants';

export const Profile: React.FC = () => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'About' | 'Impact'>('About');

  if (!user) return null;

  // Calculate stats
  const totalPoints = user.role === UserRole.VOLUNTEER 
    ? MOCK_CONTRIBUTIONS.reduce((sum, c) => sum + c.points, 0) 
    : 0;

  // Filter impact data based on role
  const impactData = user.role === UserRole.NGO 
    ? MOCK_VOLUNTEER_IMPACT // In a real app, filter by NGO ID
    : MOCK_VOLUNTEER_IMPACT.filter(i => i.volunteerName === user.name || i.volunteerId === user.id);

  // Stats for summary cards
  const uniqueVolunteers = user.role === UserRole.NGO ? new Set(impactData.map(i => i.volunteerName)).size : 0;
  const uniqueNGOs = user.role === UserRole.VOLUNTEER ? new Set(impactData.map(i => i.ngoName)).size : 0;
  const totalFunds = impactData.reduce((s, i) => s + i.fundsRaised, 0);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        
        {/* Profile Header */}
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-24 h-24 rounded-3xl border-4 border-white object-cover shadow-md"
              />
              {user.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  <i className="fas fa-check text-[10px]"></i>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2 border border-gray-200 rounded-xl text-sm font-bold hover:bg-gray-50 transition-all">
                Edit Profile
              </button>
            </div>
          </div>

          <div className="mb-6">
            <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
              {user.name}
              <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-bold uppercase tracking-widest">
                {user.role}
              </span>
            </h1>
            <p className="text-gray-500 font-medium">{user.email}</p>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
              <span className="flex items-center gap-1"><i className="fas fa-map-marker-alt"></i> {user.location || 'Global Headquarters'}</span>
              <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> Joined {user.role === UserRole.NGO ? 'Jan 2023' : 'Nov 2024'}</span>
            </div>
          </div>

          {/* Tabs Navigation */}
          <div className="flex gap-8 border-b border-gray-100 mb-8">
            <button 
              onClick={() => setActiveTab('About')}
              className={`pb-4 text-sm font-bold transition-all relative ${activeTab === 'About' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {user.role === UserRole.NGO ? 'Organization Overview' : 'About Me'}
              {activeTab === 'About' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('Impact')}
              className={`pb-4 text-sm font-bold transition-all relative ${activeTab === 'Impact' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {user.role === UserRole.NGO ? 'Volunteer Impact' : 'Volunteer Contribution'}
              {activeTab === 'Impact' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-full"></div>}
            </button>
          </div>

          {activeTab === 'About' ? (
            <div className="grid md:grid-cols-2 gap-8 animate-in fade-in duration-300">
              {/* Left Column */}
              <div className="space-y-8">
                {user.role === UserRole.VOLUNTEER && (
                  <>
                    <section>
                      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {user.skills && user.skills.length > 0 ? user.skills.map((skill, i) => (
                          <span key={i} className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-bold">
                            {skill}
                          </span>
                        )) : <p className="text-xs text-gray-400">No skills added yet.</p>}
                      </div>
                    </section>

                    <section>
                      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Interests</h3>
                      <div className="flex flex-wrap gap-2">
                        {user.interests && user.interests.length > 0 ? user.interests.map((interest: any, i) => (
                          <span key={i} className="px-3 py-1 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold">
                            {typeof interest === 'string' ? interest : Object.values(CauseArea)[interest as number]}
                          </span>
                        )) : <p className="text-xs text-gray-400">No interests added yet.</p>}
                      </div>
                    </section>
                  </>
                )}

                {user.role === UserRole.NGO && (
                  <section>
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Organization Details</h3>
                    <div className="bg-gray-50 rounded-2xl p-4 space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Reg. Number</span>
                        <span className="font-bold text-gray-900">{user.regNumber || 'NGO-2023-XYZ'}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Verification</span>
                        <span className={user.isVerified ? "font-bold text-green-600" : "font-bold text-amber-600"}>
                          {user.isVerified ? 'Verified Organization' : 'Pending Review'}
                        </span>
                      </div>
                    </div>
                  </section>
                )}
              </div>

              {/* Right Column / Impact Stats */}
              <div className="space-y-6">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Impact Overview</h3>
                <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-100">
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest">Community Reach</p>
                    <span className="text-xs bg-white/20 px-2 py-1 rounded-full font-bold">Active</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <h2 className="text-3xl font-black">{user.role === UserRole.NGO ? uniqueVolunteers : impactData.length}</h2>
                      <span className="text-indigo-200 text-[10px] font-bold uppercase tracking-tighter">
                        {user.role === UserRole.NGO ? 'Volunteers Engaged' : 'Projects Completed'}
                      </span>
                    </div>
                    <div className="flex flex-col border-l border-white/10 pl-4">
                      <h2 className="text-3xl font-black">{user.role === UserRole.NGO ? '12' : totalPoints}</h2>
                      <span className="text-indigo-200 text-[10px] font-bold uppercase tracking-tighter">
                        {user.role === UserRole.NGO ? 'Active Projects' : 'Total Points'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex justify-between">
                    <div className="text-center flex-1">
                      <p className="text-[10px] text-indigo-100 uppercase tracking-tighter">Impact Level</p>
                      <p className="font-bold">Platinum</p>
                    </div>
                    <div className="text-center flex-1 border-l border-white/10">
                      <p className="text-[10px] text-indigo-100 uppercase tracking-tighter">Verification</p>
                      <p className="font-bold">{user.isVerified ? 'Level 2' : 'Level 1'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-in slide-in-from-bottom-4 duration-300">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {user.role === UserRole.NGO ? 'Volunteer Contributions History' : 'My Project History'}
                  </h3>
                  <p className="text-sm text-gray-500">Breakdown of impact generated through verified social work.</p>
                </div>
                <div className="flex gap-2">
                  <div className="bg-green-50 px-4 py-2 rounded-xl border border-green-100">
                    <p className="text-[10px] font-black text-green-700 uppercase tracking-wider">Total Impact Value</p>
                    <p className="text-xl font-black text-green-600">{formatCurrency(totalFunds)}</p>
                  </div>
                  <div className="bg-blue-50 px-4 py-2 rounded-xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-700 uppercase tracking-wider">
                      {user.role === UserRole.NGO ? 'Engaged Volunteer' : 'NGOs Helped'}
                    </p>
                    <p className="text-xl font-black text-blue-600">{user.role === UserRole.NGO ? uniqueVolunteers : uniqueNGOs}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                          {user.role === UserRole.NGO ? 'Volunteer Name' : 'NGO / Organization'}
                        </th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Work (Project)</th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Cause</th>
                        <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Funds Raised</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {impactData.map((impact) => (
                        <tr key={impact.id} className="hover:bg-gray-50/50 transition-colors group">
                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black text-xs border border-indigo-100">
                                {(user.role === UserRole.NGO ? impact.volunteerName : impact.ngoName).split(' ').map(n => n[0]).join('')}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-bold text-gray-900 text-sm">
                                  {user.role === UserRole.NGO ? impact.volunteerName : impact.ngoName}
                                </span>
                                {user.role === UserRole.VOLUNTEER && (
                                  <span className="text-[8px] text-blue-500 font-bold flex items-center gap-1 uppercase tracking-tighter">
                                    <i className="fas fa-check-circle"></i> Verified Partner
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <p className="text-sm text-gray-700 font-bold group-hover:text-indigo-600 transition-colors">{impact.workTitle}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">Completed {impact.dateCompleted}</p>
                          </td>
                          <td className="px-6 py-5">
                            <span className="px-2.5 py-1 bg-gray-100 text-gray-600 text-[10px] font-black rounded-md uppercase tracking-wider">
                              {impact.cause}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-right">
                            <div className="flex flex-col items-end">
                              <span className="font-black text-gray-900 text-sm">{formatCurrency(impact.fundsRaised)}</span>
                              <span className="text-[10px] text-green-500 font-bold flex items-center gap-1">
                                <i className="fas fa-caret-up"></i> +{Math.floor(Math.random() * 15) + 5}% Target
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {impactData.length === 0 && (
                        <tr>
                          <td colSpan={4} className="px-6 py-20 text-center text-gray-400 font-medium italic">
                            No contribution records found yet. Start making an impact!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
