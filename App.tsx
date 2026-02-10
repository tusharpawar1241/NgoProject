
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './store';
import { Navbar, Sidebar } from './components/Layout';
import { Feed } from './components/Feed';
import { NGODashboard } from './components/NGODashboard';
import { NGOApplicants } from './components/NGOApplicants';
import { NGOPostOpportunity } from './components/NGOPostOpportunity';
import { NGOVerification } from './components/NGOVerification';
import { MyApplications } from './components/MyApplications';
import { Certificates } from './components/Certificates';
import { Contributions } from './components/Contributions';
import { Profile } from './components/Profile';
import { Settings } from './components/Settings';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const { isLoggedIn, user, login } = useApp();
  const [activeTab, setActiveTab] = useState<string>('');

  // Set default tab based on role when logged in
  useEffect(() => {
    if (isLoggedIn && user) {
      setActiveTab(user.role === UserRole.VOLUNTEER ? 'Feed' : 'Dashboard');
    }
  }, [isLoggedIn, user]);

  // Listen for global tab change events
  useEffect(() => {
    const handleTabChange = (e: any) => {
      if (e.detail) setActiveTab(e.detail);
    };
    window.addEventListener('changeTab', handleTabChange);
    return () => window.removeEventListener('changeTab', handleTabChange);
  }, []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Navbar setActiveTab={setActiveTab} />
        <main className="flex-1 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
          <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
                Empower <span className="text-indigo-600 underline decoration-indigo-200">Change</span>, Join the Movement.
              </h1>
              <p className="text-lg text-slate-600 font-medium">
                The world's first verified platform connecting NGOs with passionate volunteers. Find opportunities that matter.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" />
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">+2k</div>
                </div>
                <p className="text-sm font-semibold text-slate-500 self-center">Joined by 2000+ volunteers today</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Choose your impact path</h2>
              <div className="space-y-4">
                <button 
                  onClick={() => login(UserRole.VOLUNTEER)}
                  className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-indigo-50 hover:border-indigo-500 hover:bg-indigo-50/30 transition-all group relative overflow-hidden"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-indigo-100 group-hover:scale-110 transition-transform shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=300&h=300&auto=format&fit=crop" 
                      alt="Volunteering" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left z-10">
                    <h3 className="font-bold text-slate-900">I want to Volunteer</h3>
                    <p className="text-sm text-slate-500 font-medium">Discover projects and grow your impact.</p>
                  </div>
                  <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                    <i className="fas fa-user-heart text-7xl text-indigo-600"></i>
                  </div>
                </button>
                <button 
                  onClick={() => login(UserRole.NGO)}
                  className="w-full flex items-center gap-4 p-5 rounded-2xl border-2 border-purple-50 hover:border-purple-500 hover:bg-purple-50/30 transition-all group relative overflow-hidden"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-purple-100 group-hover:scale-110 transition-transform shadow-sm">
                    <img 
                      src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=300&h=300&auto=format&fit=crop" 
                      alt="NGO" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-left z-10">
                    <h3 className="font-bold text-slate-900">I am an NGO</h3>
                    <p className="text-sm text-slate-500 font-medium">Post opportunities and manage volunteers.</p>
                  </div>
                  <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                    <i className="fas fa-building-ngo text-7xl text-purple-600"></i>
                  </div>
                </button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center gap-6 grayscale opacity-50">
                <i className="fab fa-google text-xl"></i>
                <i className="fab fa-facebook text-xl"></i>
                <i className="fab fa-linkedin text-xl"></i>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'Profile':
        return <Profile />;
      case 'Settings':
        return <Settings />;
      case 'My Applications':
        return <MyApplications />;
      case 'Certificates':
        return <Certificates />;
      case 'Contributions':
        return <Contributions />;
      
      // NGO specific routes
      case 'Dashboard':
        return <NGODashboard />;
      case 'Applicants':
        return <NGOApplicants />;
      case 'Post Opportunity':
        return <NGOPostOpportunity onSuccess={() => setActiveTab('Dashboard')} />;
      case 'Verification Status':
        return <NGOVerification />;

      case 'Feed':
      default:
        return user?.role === UserRole.VOLUNTEER ? <Feed /> : <NGODashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar setActiveTab={setActiveTab} />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
