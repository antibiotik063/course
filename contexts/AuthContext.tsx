'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

const STORAGE_KEY = 'eurasia.mock-user';

export interface MockUser {
  id: string;
  email: string;
}

export interface MockProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  is_admin: boolean;
  payment_status: 'pending' | 'paid' | 'failed';
}

interface AuthContextType {
  user: MockUser | null;
  profile: MockProfile | null;
  session: { user: MockUser } | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function buildProfile(email: string, fullName?: string): MockProfile {
  const fallbackName = email.split('@')[0].replace(/[._-]+/g, ' ').trim();
  const normalizedName = fullName?.trim() || fallbackName || 'Студент';

  return {
    id: 'mock-user',
    email,
    full_name: normalizedName,
    avatar_url: null,
    is_admin: false,
    payment_status: 'paid',
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [profile, setProfile] = useState<MockProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const rawValue = window.localStorage.getItem(STORAGE_KEY);

      if (rawValue) {
        const savedProfile = JSON.parse(rawValue) as MockProfile;
        setProfile(savedProfile);
        setUser({ id: savedProfile.id, email: savedProfile.email });
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const persistProfile = (nextProfile: MockProfile) => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProfile));
    setProfile(nextProfile);
    setUser({ id: nextProfile.id, email: nextProfile.email });
  };

  const signIn = async (email: string) => {
    const nextProfile = buildProfile(email);
    persistProfile(nextProfile);
    return { error: null };
  };

  const signUp = async (email: string, _password: string, fullName?: string) => {
    const nextProfile = buildProfile(email, fullName);
    persistProfile(nextProfile);
    return { error: null };
  };

  const signOut = async () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setProfile(null);
  };

  const refreshProfile = async () => {
    if (!profile) return;
    persistProfile(profile);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session: user ? { user } : null,
        loading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
