import React, { useEffect, useState, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../config/firebase';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { CheckCircle, XCircle, Loader, AlertCircle } from 'lucide-react';

/**
 * Firebase Connection Tester
 * Shows connection status and helps debug Firebase setup
 */
const FirebaseTest = () => {
  const { user, profile, loading: authLoading } = useAuth();
  const [status, setStatus] = useState({
    auth: { status: 'loading', message: 'Checking authentication...' },
    firestore: { status: 'loading', message: 'Checking Firestore...' },
    config: { status: 'loading', message: 'Checking configuration...' },
  });

  const testFirebaseConnection = useCallback(async () => {
    // Test 1: Check Firebase Config
    try {
      if (!db) {
        setStatus(prev => ({
          ...prev,
          config: {
            status: 'error',
            message: 'Firebase not initialized. Check config/firebase.js',
          },
        }));
        return;
      }

      setStatus(prev => ({
        ...prev,
        config: { status: 'success', message: 'Firebase configured ✓' },
      }));
    } catch (error) {
      setStatus(prev => ({
        ...prev,
        config: {
          status: 'error',
          message: `Config error: ${error.message}`,
        },
      }));
    }

    // Test 2: Check Authentication
    try {
      if (authLoading) {
        setStatus(prev => ({
          ...prev,
          auth: { status: 'loading', message: 'Authenticating...' },
        }));
        return;
      }

      if (!user) {
        setStatus(prev => ({
          ...prev,
          auth: {
            status: 'error',
            message: 'Not authenticated. Check Firebase Auth is enabled',
          },
        }));
        return;
      }

      setStatus(prev => ({
        ...prev,
        auth: {
          status: 'success',
          message: `Authenticated as ${profile?.username || user.uid.slice(0, 8)}`,
        },
      }));
    } catch (error) {
      setStatus(prev => ({
        ...prev,
        auth: { status: 'error', message: `Auth error: ${error.message}` },
      }));
    }

    // Test 3: Check Firestore Connection
    try {
      const testRef = collection(db, 'users');
      const q = query(testRef, limit(1));
      await getDocs(q);

      setStatus(prev => ({
        ...prev,
        firestore: {
          status: 'success',
          message: 'Firestore connected ✓',
        },
      }));
    } catch (error) {
      setStatus(prev => ({
        ...prev,
        firestore: {
          status: 'error',
          message:
            error.code === 'permission-denied'
              ? 'Firestore rules need to be deployed'
              : `Firestore error: ${error.message}`,
        },
      }));
    }
  }, [user, authLoading, profile]);

  useEffect(() => {
    testFirebaseConnection();
  }, [testFirebaseConnection]);

  const getStatusIcon = status => {
    switch (status) {
      case 'success':
        return <CheckCircle size={16} className="text-green-400" />;
      case 'error':
        return <XCircle size={16} className="text-red-400" />;
      case 'loading':
        return <Loader size={16} className="text-yellow-400 animate-spin" />;
      default:
        return <AlertCircle size={16} className="text-gray-400" />;
    }
  };

  const getStatusColor = status => {
    switch (status) {
      case 'success':
        return 'border-green-500/30 bg-green-900/20';
      case 'error':
        return 'border-red-500/30 bg-red-900/20';
      case 'loading':
        return 'border-yellow-500/30 bg-yellow-900/20';
      default:
        return 'border-gray-500/30 bg-gray-900/20';
    }
  };

  const allSuccess = Object.values(status).every(s => s.status === 'success');
  const hasErrors = Object.values(status).some(s => s.status === 'error');

  return (
    <div className="card mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold text-gray-100">🔥 Firebase Status</h3>
        {allSuccess && (
          <span className="text-xs text-green-400 font-semibold">All Systems Operational</span>
        )}
        {hasErrors && (
          <button
            onClick={testFirebaseConnection}
            className="text-xs text-blue-400 hover:text-blue-300 underline"
          >
            Retry
          </button>
        )}
      </div>

      <div className="flex flex-col gap-2">
        {Object.entries(status).map(([key, { status: s, message }]) => (
          <div
            key={key}
            className={`flex items-center gap-2 p-2 rounded-md border ${getStatusColor(s)} transition-all`}
          >
            {getStatusIcon(s)}
            <div className="flex-1">
              <div className="text-xs font-semibold capitalize text-gray-200">
                {key === 'firestore' ? 'Firestore Database' : key}
              </div>
              <div className="text-[10px] text-gray-400">{message}</div>
            </div>
          </div>
        ))}
      </div>

      {hasErrors && (
        <div className="mt-3 p-2 rounded-md bg-gray-900/50 border border-gray-700">
          <div className="text-xs font-semibold text-gray-300 mb-1">Troubleshooting:</div>
          <ul className="text-[10px] text-gray-400 space-y-1 ml-4 list-disc">
            <li>Make sure you've created a Firebase project</li>
            <li>
              Update <code className="text-blue-400">src/config/firebase.js</code> with your config
            </li>
            <li>Enable Anonymous Authentication in Firebase Console</li>
            <li>Deploy Firestore security rules</li>
            <li>Check browser console for detailed errors</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default FirebaseTest;
