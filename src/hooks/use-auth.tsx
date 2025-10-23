'use client';
import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { User, UserRole } from '@/lib/types';
import { useToast } from './use-toast';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => void;
  logout: () => void;
  signup: (name: string, email: string, role: UserRole, pass: string) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    setLoading(true);
    try {
      const storedUser = sessionStorage.getItem('localdeal-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from sessionStorage", error);
      sessionStorage.removeItem('localdeal-user');
    }
    setLoading(false);
  }, []);

  const login = (email: string) => {
    const role = email.includes('shop') ? 'shop owner' : 'user';
    const name = email.split('@')[0].replace(/./, c => c.toUpperCase());
    const mockUser: User = {
      id: 'user-' + Date.now(),
      name,
      email,
      role,
    };
    setUser(mockUser);
    sessionStorage.setItem('localdeal-user', JSON.stringify(mockUser));
    toast({ title: 'Login Successful', description: `Welcome back, ${name}!` });
    router.push('/');
  };

  const signup = (name: string, email: string, role: UserRole) => {
    const mockUser: User = { id: 'user-' + Date.now(), name, email, role };
    setUser(mockUser);
    sessionStorage.setItem('localdeal-user', JSON.stringify(mockUser));
    toast({ title: 'Signup Successful', description: `Welcome to LocalDeal Pro, ${name}!` });
    router.push('/');
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('localdeal-user');
    router.push('/');
    toast({ title: 'Logged Out', description: 'You have been successfully logged out.' });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup, loading }}>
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
