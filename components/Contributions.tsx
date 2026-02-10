
import React from 'react';
import { MOCK_CONTRIBUTIONS } from '../constants';

export const Contributions: React.FC = () => {
  const totalHours = MOCK_CONTRIBUTIONS.reduce((sum, c) => sum + c.hours, 0);
  const totalPoints = MOCK_CONTRIBUTIONS.reduce((sum, c) => sum + c.points, 0);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Contributions</h1>
        <p className="text-gray-500">Track your journey and the impact you've made.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
          <p className="text-indigo-100 text-sm font-medium mb-1">Impact Points</p>
          <h2 className="text-3xl font-black">{totalPoints}</h2>
          <p className="text-indigo-100 text-[10px] mt-2">+15% from last month</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium mb-1">Total Hours</p>
          <h2 className="text-3xl font-black text-gray-900">{totalHours}h</h2>
          <p className="text-green-500 text-[10px] mt-2 font-bold flex items-center gap-1">
            <i className="fas fa-arrow-up"></i> Top 5% in Community
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-sm font-medium mb-1">Projects</p>
          <h2 className="text-3xl font-black text-gray-900">{MOCK_CONTRIBUTIONS.length}</h2>
          <p className="text-gray-400 text-[10px] mt-2 font-medium">Verified Contributions</p>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-gray-50">
          <h2 className="font-bold text-gray-800">History</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {MOCK_CONTRIBUTIONS.map((item, idx) => (
            <div key={item.id} className="p-6 flex items-start gap-4 hover:bg-gray-50 transition-colors">
              <div className="relative mt-1">
                <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 z-10 relative">
                  <i className="fas fa-star text-sm"></i>
                </div>
                {idx !== MOCK_CONTRIBUTIONS.length - 1 && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-gray-100"></div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  <span className="text-xs font-black text-indigo-600">+{item.points} pts</span>
                </div>
                <p className="text-sm text-gray-500 font-medium mb-2">{item.ngoName}</p>
                <div className="flex items-center gap-4">
                   <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                     <i className="far fa-calendar"></i> {item.date}
                   </span>
                   <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                     <i className="far fa-clock"></i> {item.hours} hours
                   </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
