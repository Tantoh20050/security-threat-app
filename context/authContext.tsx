import React, { createContext, useState, useContext, useEffect } from 'react';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Define types
interface User {
  id?: string;
  name?: string;
  email?: string;
  token?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string; data?: any }>;
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string; data?: any }>;
  signOut: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }
    } catch (err) {
      console.error('Failed to load user:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // MOCK SIGN IN - No backend required
  const signIn = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('Mock sign in with:', email);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock validation
      if (!email || !password) {
        return { success: false, error: 'Email and password are required' };
      }
      
      if (password.length < 3) {
        return { success: false, error: 'Password must be at least 3 characters' };
      }
      
      // Create mock user
      const mockUser = {
        id: '1',
        name: email.split('@')[0],
        email: email,
        token: 'mock-token-' + Date.now()
      };
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      await AsyncStorage.setItem('userToken', mockUser.token);
      
      // Update state
      setUser(mockUser);
      
      // Navigate to home
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 100);
      
      return { success: true, data: { user: mockUser } };
      
    } catch (err: any) {
      const errorMessage = err?.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // MOCK SIGN UP - No backend required
  const signUp = async (name: string, email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('Mock sign up with:', { name, email });
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock validation
      if (!name || !email || !password) {
        return { success: false, error: 'All fields are required' };
      }
      
      if (password.length < 6) {
        return { success: false, error: 'Password must be at least 6 characters' };
      }
      
      // Create mock user
      const mockUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        token: 'mock-token-' + Date.now()
      };
      
      // Save to AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(mockUser));
      await AsyncStorage.setItem('userToken', mockUser.token);
      
      // Update state
      setUser(mockUser);
      
      // Navigate to home
      setTimeout(() => {
        router.replace('/(tabs)');
      }, 100);
      
      return { success: true, data: { user: mockUser } };
      
    } catch (err: any) {
      const errorMessage = err?.message || 'Registration failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      setIsLoading(true);
      await AsyncStorage.multiRemove(['user', 'userToken']);
      setUser(null);
      setError(null);
      
      setTimeout(() => {
        router.replace('/auth/login');
      }, 100);
    } catch (err: any) {
      console.error('Sign out error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    error,
    signIn,
    signUp,
    signOut,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};