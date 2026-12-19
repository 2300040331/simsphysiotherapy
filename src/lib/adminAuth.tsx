import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, logOutFirebase, signInWithGoogle } from './firebase.ts';
import type { AdminUserProfile } from './cmsTypes.ts';

interface AdminAuthValue {
  user: AdminUserProfile | null;
  loading: boolean;
  authStatus: {
    hasPasswordAdmin: boolean;
    hasAnyAdmin: boolean;
    passcodeConfigured: boolean;
  } | null;
  error: string | null;
  clearError: () => void;
  loginWithGoogle: () => Promise<boolean>;
  loginWithPassword: (email: string, password: string) => Promise<boolean>;
  claimInitialAdmin: (email: string, displayName: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  authFetch: (input: string, init?: RequestInit) => Promise<Response>;
  refreshStatus: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export const AdminAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AdminUserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AdminAuthValue['authStatus']>(null);

  // Hold custom session bearer token strictly in JS memory (never localStorage)
  const memoryTokenRef = useRef<string | null>(null);

  const refreshStatus = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/status', { cache: 'no-store' });
      if (res.ok) {
        setAuthStatus(await res.json());
      }
    } catch {
      // ignore transient network check
    }
  }, []);

  const getActiveToken = useCallback(async (): Promise<string | null> => {
    if (memoryTokenRef.current) return memoryTokenRef.current;
    await auth.authStateReady();
    if (auth.currentUser) {
      return auth.currentUser.getIdToken();
    }
    return null;
  }, []);

  const authFetch = useCallback(
    async (input: string, init: RequestInit = {}): Promise<Response> => {
      const token = await getActiveToken();
      if (!token) {
        throw new Error('Authentication required. Please sign in.');
      }
      const headers = new Headers(init.headers);
      headers.set('Authorization', `Bearer ${token}`);
      if (typeof init.body === 'string' && !headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
      return fetch(input, { ...init, headers, cache: 'no-store' });
    },
    [getActiveToken]
  );

  const verifyCurrentSession = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || 'Unauthorized account.');
        setUser(null);
        return false;
      }
      setUser(data.user);
      setError(null);
      return true;
    } catch {
      setError('Could not verify your session.');
      return false;
    }
  }, []);

  useEffect(() => {
    void refreshStatus();
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (memoryTokenRef.current) {
        setLoading(false);
        return;
      }
      if (fbUser) {
        const token = await fbUser.getIdToken();
        await verifyCurrentSession(token);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [refreshStatus, verifyCurrentSession]);

  const loginWithGoogle = useCallback(async () => {
    setError(null);
    try {
      const cred = await signInWithGoogle();
      memoryTokenRef.current = null;
      const token = await cred.user.getIdToken();
      const ok = await verifyCurrentSession(token);
      await refreshStatus();
      return ok;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In cancelled or failed.';
      setError(msg.includes('popup-closed') ? 'Sign-in popup was closed.' : msg);
      return false;
    }
  }, [refreshStatus, verifyCurrentSession]);

  const loginWithPassword = useCallback(
    async (email: string, password: string) => {
      setError(null);
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data?.error || 'Invalid email or password.');
          return false;
        }
        memoryTokenRef.current = data.token;
        setUser(data.user);
        return true;
      } catch {
        setError('Unable to sign in right now.');
        return false;
      }
    },
    []
  );

  const claimInitialAdmin = useCallback(
    async (email: string, displayName: string, password: string) => {
      setError(null);
      try {
        const res = await fetch('/api/auth/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, displayName, password }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data?.error || 'Could not set up admin account.');
          return false;
        }
        memoryTokenRef.current = data.token;
        setUser(data.user);
        await refreshStatus();
        return true;
      } catch {
        setError('Setup request failed.');
        return false;
      }
    },
    [refreshStatus]
  );

  const logout = useCallback(async () => {
    memoryTokenRef.current = null;
    setUser(null);
    setError(null);
    try {
      await logOutFirebase();
    } catch {
      // ignore if signed in via password session
    }
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        loading,
        authStatus,
        error,
        clearError: () => setError(null),
        loginWithGoogle,
        loginWithPassword,
        claimInitialAdmin,
        logout,
        authFetch,
        refreshStatus,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used inside AdminAuthProvider');
  return ctx;
}
