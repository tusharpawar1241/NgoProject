
import React, { useState } from 'react';

export const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    updates: true,
  });

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:ml-64">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-500">Manage your account preferences and security.</p>
      </div>

      <div className="space-y-6">
        {/* Account Section */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-50">
            <h2 className="font-bold text-gray-900">Account Security</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="font-bold text-gray-900 text-sm">Change Password</p>
                <p className="text-xs text-gray-500">Last changed 3 months ago</p>
              </div>
              <button className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-bold hover:bg-gray-50">Update</button>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-gray-50">
              <div>
                <p className="font-bold text-gray-900 text-sm">Two-Factor Authentication</p>
                <p className="text-xs text-gray-500">Add an extra layer of security</p>
              </div>
              <button className="px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-xs font-bold hover:bg-indigo-100">Enable</button>
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-gray-50">
            <h2 className="font-bold text-gray-900">Notifications</h2>
          </div>
          <div className="p-6 space-y-4">
            {[
              { id: 'email', label: 'Email Notifications', desc: 'Receive new opportunity alerts via email' },
              { id: 'push', label: 'Push Notifications', desc: 'Direct alerts on your device' },
              { id: 'updates', label: 'Platform Updates', desc: 'News about SocialImpact Hub features' },
            ].map((pref) => (
              <div key={pref.id} className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-gray-900 text-sm">{pref.label}</p>
                  <p className="text-xs text-gray-500">{pref.desc}</p>
                </div>
                <button 
                  onClick={() => setNotifications({...notifications, [pref.id]: !notifications[pref.id as keyof typeof notifications]})}
                  className={`w-12 h-6 rounded-full transition-colors relative ${notifications[pref.id as keyof typeof notifications] ? 'bg-indigo-600' : 'bg-gray-200'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications[pref.id as keyof typeof notifications] ? 'right-1' : 'left-1'}`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-3xl border border-red-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-red-900">Deactivate Account</h2>
            <p className="text-xs text-red-700">This will permanently remove all your data. This action is irreversible.</p>
          </div>
          <button className="px-6 py-2 bg-red-600 text-white rounded-xl text-xs font-bold hover:bg-red-700 shadow-md shadow-red-100">
            Deactivate
          </button>
        </div>
      </div>
    </div>
  );
};
