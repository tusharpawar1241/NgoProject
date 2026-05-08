
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, Opportunity, Application, Notification } from './types';
import { INITIAL_OPPORTUNITIES } from './constants';
import { auth, db, googleProvider } from './services/firebase';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  opportunities: Opportunity[];
  setOpportunities: React.Dispatch<React.SetStateAction<Opportunity[]>>;
  applications: Application[];
  setApplications: React.Dispatch<React.SetStateAction<Application[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
  isLoggedIn: boolean;
  isDemoMode: boolean;
  login: (role: UserRole) => Promise<void>;
  logout: () => void;
  loading: boolean;
  addOpportunity: (opp: Opportunity) => Promise<void>;
  addApplication: (app: Application) => Promise<void>;
  error: string | null;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('local_opportunities');
    return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
  });
  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('local_applications');
    return saved ? JSON.parse(saved) : [];
  });
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  // Sync state to local storage for Demo Mode persistence
  useEffect(() => {
    if (isDemoMode) {
      localStorage.setItem('local_opportunities', JSON.stringify(opportunities));
      localStorage.setItem('local_applications', JSON.stringify(applications));
    }
  }, [opportunities, applications, isDemoMode]);

  // Load Opportunities & Applications from Firestore with error handling
  useEffect(() => {
    if (!db) {
      setIsDemoMode(true);
      return;
    }

    const unsubOpp = db.collection('opportunities').onSnapshot(
      (snap: any) => {
        const opps = snap.docs.map((doc: any) => ({ ...doc.data(), id: doc.id }));
        if (opps.length > 0) {
          setOpportunities(opps);
          setIsDemoMode(false);
        }
      },
      (err: any) => {
        console.warn("Firestore connectivity issue:", err.message);
        if (err.code === 'permission-denied') {
          setIsDemoMode(true);
          setError("Cloud Firestore API is disabled. Running in Demo Mode with persistent local data.");
        }
      }
    );

    const unsubApp = db.collection('applications').onSnapshot(
      (snap: any) => {
        const apps = snap.docs.map((doc: any) => ({ ...doc.data(), id: doc.id }));
        if (apps.length > 0) setApplications(apps);
      },
      (err: any) => {
        console.warn("Firestore applications listener error:", err.message);
      }
    );

    return () => {
      unsubOpp();
      unsubApp();
    };
  }, []);

  // Sync with Firebase Auth
  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser: any) => {
      setLoading(true);
      if (firebaseUser) {
        try {
          if (db) {
            const userDoc = await db.collection('users').doc(firebaseUser.uid).get();
            if (userDoc.exists) {
              setUser({ ...userDoc.data(), id: firebaseUser.uid } as User);
            } else {
              setUser({
                id: firebaseUser.uid,
                name: firebaseUser.displayName || 'Anonymous User',
                email: firebaseUser.email || '',
                role: UserRole.VOLUNTEER,
                avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'U')}&background=random`,
              });
            }
          }
        } catch (e) {
          console.warn("Error fetching user from Firestore:", e);
          setUser({
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'Anonymous User',
            email: firebaseUser.email || '',
            role: UserRole.VOLUNTEER,
            avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'U')}&background=random`,
          });
        }
      } else {
        const localUser = localStorage.getItem('demo_user');
        if (localUser) setUser(JSON.parse(localUser));
        else setUser(null);
      }
      setLoading(false);
    }, (err: any) => {
      console.error("Auth state listener error:", err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (role: UserRole) => {
    setError(null);
    const isSupportedProtocol = window.location.protocol === 'http:' || window.location.protocol === 'https:';

    if (!auth || !googleProvider || !isSupportedProtocol || isDemoMode) {
      const demoUser: User = {
        id: `demo_ngo_1`, // Fixed ID for demo NGO to match initial data
        name: `NGO Partner`,
        email: 'partner@impact.org',
        role: role,
        avatar: `https://ui-avatars.com/api/?name=NGO&background=6366f1&color=fff`,
        isVerified: true,
        skills: [],
        interests: [],
        location: 'New York, NY',
        regNumber: 'NGO-882-2024'
      };
      
      if (role === UserRole.VOLUNTEER) {
        demoUser.id = 'vol_1';
        demoUser.name = 'Alex Volunteer';
        demoUser.email = 'alex@volunteer.com';
        demoUser.avatar = `https://ui-avatars.com/api/?name=Alex&background=random`;
        demoUser.skills = ['Social Media', 'Content Writing'];
      }

      localStorage.setItem('demo_user', JSON.stringify(demoUser));
      setUser(demoUser);
      return;
    }

    try {
      const result = await auth.signInWithPopup(googleProvider);
      const firebaseUser = result.user;
      
      if (db) {
        const userRef = db.collection('users').doc(firebaseUser.uid);
        const userDoc = await userRef.get().catch(() => ({ exists: false }));
        
        if (!userDoc.exists) {
          const newUser: User = {
            id: firebaseUser.uid,
            name: firebaseUser.displayName || 'New User',
            email: firebaseUser.email || '',
            role: role,
            avatar: firebaseUser.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(firebaseUser.displayName || 'U')}&background=random`,
            isVerified: role === UserRole.NGO,
            skills: role === UserRole.VOLUNTEER ? ['Graphic Design', 'Social Media'] : [],
            interests: [],
            location: 'Remote'
          };
          await userRef.set(newUser).catch(err => console.error("DB Save failed:", err));
          setUser(newUser);
        } else {
          setUser({ ...userDoc.data(), id: firebaseUser.uid } as User);
        }
      }
    } catch (error: any) {
      console.error("Login error:", error);
      setError("Google login failed. You can retry or continue in Demo Mode.");
      setIsDemoMode(true);

      const fallbackUser: User = {
        id: role === UserRole.VOLUNTEER ? 'vol_1' : 'demo_ngo_1',
        name: role === UserRole.VOLUNTEER ? 'Alex Volunteer' : 'NGO Partner',
        email: role === UserRole.VOLUNTEER ? 'alex@volunteer.com' : 'partner@impact.org',
        role,
        avatar: role === UserRole.VOLUNTEER
          ? 'https://ui-avatars.com/api/?name=Alex&background=random'
          : 'https://ui-avatars.com/api/?name=NGO&background=6366f1&color=fff',
        isVerified: role === UserRole.NGO,
        skills: role === UserRole.VOLUNTEER ? ['Social Media', 'Content Writing'] : [],
        interests: [],
        location: 'New York, NY',
        regNumber: role === UserRole.NGO ? 'NGO-882-2024' : undefined
      };

      localStorage.setItem('demo_user', JSON.stringify(fallbackUser));
      setUser(fallbackUser);
    }
  };

  const logout = () => { 
    localStorage.removeItem('demo_user');
    if (auth) auth.signOut(); 
    setUser(null);
  };

  const addOpportunity = async (opp: Opportunity) => {
    // Optimistic Update
    setOpportunities(prev => [opp, ...prev]);
    
    if (isDemoMode || !db) return;
    
    try {
      await db.collection('opportunities').doc(opp.id).set(opp);
    } catch (e: any) {
      console.error("Firestore Save Error:", e);
      // Even if firestore fails, it stays in local state during demo/offline
    }
  };

  const addApplication = async (app: Application) => {
    const alreadyApplied = applications.some(
      existing => existing.opportunityId === app.opportunityId && existing.volunteerId === app.volunteerId
    );
    if (alreadyApplied) return;

    // Optimistic Update with duplicate guard
    setApplications(prev => [app, ...prev]);
    setOpportunities(prev =>
      prev.map(opp =>
        opp.id === app.opportunityId
          ? { ...opp, applicantsCount: (opp.applicantsCount || 0) + 1 }
          : opp
      )
    );

    if (isDemoMode || !db) return;
    
    try {
      await db.collection('applications').doc(app.id).set(app);
    } catch (e: any) {
      console.error("Firestore Save Error:", e);
    }
  };

  return (
    <AppContext.Provider value={{
      user, setUser,
      opportunities, setOpportunities,
      applications, setApplications,
      notifications, setNotifications,
      isLoggedIn: !!user,
      isDemoMode,
      login, logout,
      loading,
      addOpportunity,
      addApplication,
      error
    }}>
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 font-medium animate-pulse text-center">
              Initialising Impact Hub...<br/>
              <span className="text-xs opacity-50 font-normal">Detecting Backend Configuration</span>
            </p>
          </div>
        </div>
      ) : (
        <>
          {error && (
            <div className="fixed bottom-4 right-4 z-[9999] max-w-sm bg-white border-l-4 border-amber-500 shadow-2xl rounded-xl p-4 animate-in slide-in-from-right duration-300">
              <div className="flex gap-3">
                <i className="fas fa-plug-circle-exclamation text-amber-500 mt-1"></i>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">Offline / Demo Mode</h4>
                  <p className="text-[10px] text-gray-500 leading-relaxed mt-1">
                    Your changes will be saved locally. Enable Cloud Firestore API for full persistence.
                    <a href="https://console.cloud.google.com/apis/library/firestore.googleapis.com" target="_blank" rel="noreferrer noopener" className="text-indigo-600 hover:underline ml-1">Enable API</a>
                  </p>
                  <button onClick={() => setError(null)} className="mt-2 text-[10px] font-bold text-indigo-600 hover:underline">Dismiss</button>
                </div>
              </div>
            </div>
          )}
          {children}
        </>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
