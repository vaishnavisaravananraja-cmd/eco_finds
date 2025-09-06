'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '@/lib/types';
import { StorageManager } from '@/lib/storage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, username: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const state = StorageManager.getAppState();
    setUser(state.currentUser);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const state = StorageManager.getAppState();
    const foundUser = state.products.find(p => p.sellerId === email) as any;
    
    if (foundUser && foundUser.email === email && foundUser.password === password) {
      const user: User = {
        id: foundUser.id,
        email: foundUser.email,
        password: foundUser.password,
        username: foundUser.username,
        createdAt: foundUser.createdAt
      };
      setUser(user);
      StorageManager.setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = async (email: string, password: string, username: string): Promise<boolean> => {
    const state = StorageManager.getAppState();
    const existingUser = state.products.find(p => p.sellerId === email);
    
    if (existingUser) {
      return false; // User already exists
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      username,
      createdAt: new Date()
    };

    setUser(newUser);
    StorageManager.setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    StorageManager.setCurrentUser(null);
  };

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      StorageManager.setCurrentUser(updatedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, loading }}>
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
