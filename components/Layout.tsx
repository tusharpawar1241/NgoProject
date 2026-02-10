
import React, { useState, useEffect } from 'react';
import { useApp } from '../store';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

interface NavbarProps {
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setActiveTab }) => {
  const { user, logout, isLoggedIn, login, isDemoMode } = useApp();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const navigate = (tab: string) => {
    setActiveTab(tab);
    window.dispatchEvent(new CustomEvent('changeTab', { detail: tab }));
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 md:px-12 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate(user?.role === UserRole.VOLUNTEER ? 'Feed' : 'Dashboard')}>
          <div className="bg-indigo-600 p-2 rounded-lg">
            <i className="fas fa-hand-holding-heart text-white text-xl"></i>
          </div>
          <span className="text-2xl font-bold text-gray-900 hidden sm:inline">SocialImpact<span className="text-indigo-600">Hub</span></span>
        </div>
        
        {isDemoMode && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-100 rounded-full">
            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse"></div>
            <span className="text-[10px] font-black text-amber-700 uppercase tracking-widest">Demo Mode</span>
          </div>
        )}
      </div>

      <div className="flex-1 max-w-xl mx-4 hidden md:block">
        <div className="relative">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="Search opportunities, NGOs, or causes..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <button className="relative p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors">
              <i className="far fa-bell text-xl"></i>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                onBlur={() => setTimeout(() => setShowProfileMenu(false), 200)}
                className="flex items-center gap-2 border border-gray-200 rounded-full pr-3 pl-1 py-1 hover:border-indigo-300 transition-all"
              >
                <img src={user?.avatar} alt="User" className="w-8 h-8 rounded-full" />
                <span className="text-sm font-medium text-gray-700 hidden sm:inline">{user?.name}</span>
                <i className={`fas fa-chevron-down text-xs text-gray-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`}></i>
              </button>
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-xs font-semibold text-gray-400 uppercase">Signed in as</p>
                    <p className="text-sm font-medium text-gray-900 truncate">{user?.email}</p>
                  </div>
                  <button onClick={() => navigate('Profile')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><i className="far fa-user mr-2"></i> Profile</button>
                  <button onClick={() => navigate('Settings')} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><i className="fas fa-cog mr-2"></i> Settings</button>
                  <button onClick={logout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"><i className="fas fa-sign-out-alt mr-2"></i> Logout</button>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={() => login(UserRole.VOLUNTEER)} className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">Login as Volunteer</button>
            <button onClick={() => login(UserRole.NGO)} className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors">NGO Login</button>
          </div>
        )}
      </div>
    </nav>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { user } = useApp();

  useEffect(() => {
    const handleTabChange = (e: any) => {
      if (e.detail) setActiveTab(e.detail);
    };
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, [setActiveTab]);
  
  const menuItems = user?.role === UserRole.VOLUNTEER 
    ? [
        { id: 'Feed', icon: 'fa-house', label: 'Feed' },
        { id: 'My Applications', icon: 'fa-briefcase', label: 'My Applications' },
        { id: 'Certificates', icon: 'fa-certificate', label: 'Certificates' },
        { id: 'Contributions', icon: 'fa-star', label: 'Contributions' },
        { id: 'Profile', icon: 'fa-user', label: 'My Profile' },
        { id: 'Settings', icon: 'fa-cog', label: 'Settings' },
      ]
    : [
        { id: 'Dashboard', icon: 'fa-house', label: 'Dashboard' },
        { id: 'Post Opportunity', icon: 'fa-plus-circle', label: 'Post Opportunity' },
        { id: 'Applicants', icon: 'fa-users', label: 'Applicants' },
        { id: 'Verification Status', icon: 'fa-check-double', label: 'Verification Status' },
        { id: 'Profile', icon: 'fa-user', label: 'NGO Profile' },
        { id: 'Settings', icon: 'fa-cog', label: 'Settings' },
      ];

  const handleNav = (id: string) => {
    setActiveTab(id);
    window.dispatchEvent(new CustomEvent('changeTab', { detail: id }));
  };

  return (
    <div className="hidden lg:flex flex-col w-64 h-[calc(100vh-64px)] fixed left-0 top-16 bg-white border-r border-gray-200 py-6 px-4">
      <div className="space-y-1">
        {menuItems.map((item) => (
          <button 
            key={item.id}
            onClick={() => handleNav(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeTab === item.id 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-indigo-600'
            }`}
          >
            <i className={`fas ${item.icon} text-lg w-6`}></i>
            {item.label}
          </button>
        ))}
      </div>
      
      <div className="mt-auto">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white">
          <p className="text-xs font-semibold opacity-80 mb-1">Impact Level</p>
          <p className="text-lg font-bold mb-3">Community Hero</p>
          <div className="w-full bg-white/20 h-1.5 rounded-full mb-2">
            <div className="bg-white h-full rounded-full" style={{ width: '65%' }}></div>
          </div>
          <p className="text-[10px] opacity-90">140 more points to Gold status</p>
        </div>
      </div>
    </div>
  );
};
