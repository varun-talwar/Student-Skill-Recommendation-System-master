import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';
import { User, StudentProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: StudentProfile | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  login: (credentials: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  demoLogin: () => Promise<void>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('skillpath_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('skillpath_theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply theme to DOM
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('skillpath_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Check auth state on mount
  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          const res = await api.auth.getMe();
          setUser(res.user);
          setProfile(res.profile);
        } catch (err) {
          console.error('Session expired or invalid:', err);
          // For demo mode, restore user from token in localStorage
          const users = JSON.parse(localStorage.getItem('skillpath_users') || '[]');
          const storedUser = users.find((u: any) => u.email === localStorage.getItem('skillpath_last_email'));
          if (storedUser) {
            setUser(storedUser);
            setProfile({
              college_name: '',
              department: '',
              semester: '',
              degree: '',
              branch: '',
              cgpa: 0,
              graduation_year: new Date().getFullYear() + 4,
              location: '',
              phone: '',
              academic_strengths: '',
              areas_improvement: '',
              interests: [],
              career_goals: []
            });
          } else {
            logout();
          }
        }
      }
      setIsLoading(false);
    };
    initAuth();
  }, [token]);

  const login = async (credentials: any) => {
    const res = await api.auth.login(credentials);
    localStorage.setItem('skillpath_token', res.token);
    localStorage.setItem('skillpath_last_email', credentials.email);
    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);
  };

  const register = async (data: any) => {
    const res = await api.auth.register(data);
    localStorage.setItem('skillpath_token', res.token);
    localStorage.setItem('skillpath_last_email', data.email);
    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);
  };

  const demoLogin = async () => {
    const res = await api.auth.demoLogin();
    localStorage.setItem('skillpath_token', res.token);
    localStorage.setItem('skillpath_last_email', res.user.email);
    setToken(res.token);
    setUser(res.user);
    setProfile(res.profile);
  };

  const logout = () => {
    localStorage.removeItem('skillpath_token');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const refreshUser = async () => {
    try {
      const res = await api.auth.getMe();
      setUser(res.user);
      setProfile(res.profile);
    } catch (err) {
      console.error('Failed to refresh user profile:', err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        token,
        isLoading,
        isAuthenticated: !!user,
        theme,
        toggleTheme,
        login,
        register,
        demoLogin,
        logout,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
