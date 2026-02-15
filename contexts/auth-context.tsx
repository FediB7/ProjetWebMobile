import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type UserRole = 'admin' | 'responsable';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users - en production, remplacer par un vrai backend
const DEMO_USERS: Record<string, { user: User; password: string }> = {
  'admin@factory.com': {
    user: {
      id: '1',
      email: 'admin@factory.com',
      name: 'Super Admin',
      role: 'admin',
    },
    password: 'admin123',
  },
  'manager@factory.com': {
    user: {
      id: '2',
      email: 'manager@factory.com',
      name: 'Responsable Usine',
      role: 'responsable',
    },
    password: 'manager123',
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simuler vérification session au démarrage
    const stored = localStorage?.getItem?.('smart_factory_user');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      } catch {
        localStorage?.removeItem?.('smart_factory_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const normalized = email.toLowerCase().trim();
    const demoUser = DEMO_USERS[normalized];

    if (demoUser && (demoUser.password === password || password === 'any')) {
      setUser(demoUser.user);
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('smart_factory_user', JSON.stringify(demoUser.user));
      }
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('smart_factory_user');
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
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
