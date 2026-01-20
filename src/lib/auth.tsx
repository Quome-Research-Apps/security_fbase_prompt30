'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import type { PlanId } from '@/lib/constants';

type User = {
  id: string;
  name: string;
  email: string;
  tier: PlanId;
  usage: {
    apiCalls: number;
    storage: number; // in GB
    teamMembers: number;
  };
};

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string) => void;
  logout: () => void;
  signup: (name: string, email: string) => void;
  updateUser: (data: Partial<User>) => void;
  setTier: (tier: PlanId) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  id: '1',
  name: 'Demo User',
  email: 'user@example.com',
  tier: 'free',
  usage: {
    apiCalls: 850,
    storage: 0.9,
    teamMembers: 1,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in localStorage
    try {
      const storedUser = localStorage.getItem('tiered-saas-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
    }
    setLoading(false);
  }, []);

  const login = (email: string) => {
    setLoading(true);
    // In a real app, you'd call an API
    setTimeout(() => {
      const userData = { ...MOCK_USER, email };
      localStorage.setItem('tiered-saas-user', JSON.stringify(userData));
      setUser(userData);
      setLoading(false);
    }, 500);
  };

  const signup = (name: string, email: string) => {
    setLoading(true);
    setTimeout(() => {
      const userData = { ...MOCK_USER, name, email };
      localStorage.setItem('tiered-saas-user', JSON.stringify(userData));
      setUser(userData);
      setLoading(false);
    }, 500);
  };

  const logout = () => {
    localStorage.removeItem('tiered-saas-user');
    setUser(null);
  };

  const updateUser = useCallback((data: Partial<User>) => {
    setUser((currentUser) => {
      if (!currentUser) return null;
      const updatedUser = { ...currentUser, ...data };
      localStorage.setItem('tiered-saas-user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  }, []);

  const setTier = (tier: PlanId) => {
    updateUser({ tier });
  };
  
  const value = { user, loading, login, logout, signup, updateUser, setTier };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
