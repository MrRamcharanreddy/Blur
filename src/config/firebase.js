/**
 * Firebase Configuration
 *
 * Setup Instructions:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project called "blur-syc"
 * 3. Enable Firestore Database (Start in production mode)
 * 4. Enable Authentication > Sign-in method > Anonymous
 * 5. Go to Project Settings > General > Your apps
 * 6. Click "Add app" > Web app
 * 7. Copy the firebaseConfig values below
 * 8. Replace the placeholder values with your actual config
 */

import { initializeApp } from 'firebase/app';
import { getFirestore, enableIndexedDbPersistence } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace these with your actual Firebase config
// Get these from Firebase Console > Project Settings > Your apps
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY_HERE',
  authDomain: 'blur-syc.firebaseapp.com',
  projectId: 'blur-syc',
  storageBucket: 'blur-syc.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firestore with offline persistence
export const db = getFirestore(app);

// Enable offline persistence (data cached locally)
try {
  enableIndexedDbPersistence(db);
} catch (err) {
  if (err.code === 'failed-precondition') {
    // Multiple tabs open, persistence can only be enabled in one tab at a time
    console.warn('Persistence failed - multiple tabs open');
  } else if (err.code === 'unimplemented') {
    // The current browser doesn't support persistence
    console.warn('Persistence not available in this browser');
  }
}

// Initialize Firebase Authentication
export const auth = getAuth(app);

export default app;
