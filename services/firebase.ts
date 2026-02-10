
// Build config from env so we do not ship secrets. Uses Vite's import.meta.env (prefixed with VITE_).
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const hasConfig = Object.values(firebaseConfig).every(Boolean);
const canUseFirebase = typeof window !== 'undefined' && typeof window.firebase !== 'undefined';

// Initialize Firebase only once and only when config + SDK are present
const initFirebase = () => {
  if (!hasConfig) {
    console.warn('Firebase config missing. Running in local/demo mode.');
    return;
  }
  if (!canUseFirebase) {
    console.warn('Firebase SDK not loaded in window. Skipping initialization.');
    return;
  }
  if (window.firebase.apps.length) return;

  try {
    window.firebase.initializeApp(firebaseConfig);
    // Optional: Enable offline persistence for better reliability
    window.firebase.firestore().enablePersistence().catch((err: any) => {
      if (err.code === 'failed-precondition') {
        console.warn('Multiple tabs open, persistence can only be enabled in one tab at a time.');
      } else if (err.code === 'unimplemented') {
        console.warn('The current browser does not support all of the features required to enable persistence');
      }
    });
  } catch (e) {
    console.error('Firebase Initialization Error:', e);
  }
};

initFirebase();

export const auth = hasConfig && canUseFirebase ? window.firebase.auth() : null;
export const db = hasConfig && canUseFirebase ? window.firebase.firestore() : null;
export const googleProvider = hasConfig && canUseFirebase ? new window.firebase.auth.GoogleAuthProvider() : null;

// Type definitions for window.firebase to avoid TS errors
declare global {
  interface Window {
    firebase: any;
  }
}
