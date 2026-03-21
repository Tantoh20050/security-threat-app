import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeType = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: ThemeType;
  isDarkMode: boolean;
  setTheme: (theme: ThemeType) => void;
  toggleTheme: () => void;
  colors: typeof lightColors;
}

const lightColors = {
  primary: '#007AFF',
  background: '#f5f5f5',
  card: '#ffffff',
  text: '#333333',
  textSecondary: '#666666',
  textLight: '#999999',
  border: '#e0e0e0',
  danger: '#FF3B30',
  success: '#4CAF50',
  warning: '#FF9500',
  headerBackground: '#ffffff',
  headerText: '#333333',
  tabBar: '#ffffff',
  tabBarActive: '#007AFF',
  tabBarInactive: '#8E8E93',
  inputBackground: '#f9f9f9',
  placeholder: '#999999',
  cardShadow: '#000000',
};

const darkColors = {
  primary: '#0A84FF',
  background: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#AAAAAA',
  textLight: '#666666',
  border: '#2C2C2C',
  danger: '#FF453A',
  success: '#32D74B',
  warning: '#FF9F0A',
  headerBackground: '#1E1E1E',
  headerText: '#FFFFFF',
  tabBar: '#1E1E1E',
  tabBarActive: '#0A84FF',
  tabBarInactive: '#8E8E93',
  inputBackground: '#2C2C2C',
  placeholder: '#666666',
  cardShadow: '#000000',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = '@app_theme';

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<ThemeType>('system');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved theme preference
  useEffect(() => {
    loadThemePreference();
  }, []);

  // Update isDarkMode when theme or system theme changes
  useEffect(() => {
    if (theme === 'system') {
      setIsDarkMode(systemColorScheme === 'dark');
    } else {
      setIsDarkMode(theme === 'dark');
    }
  }, [theme, systemColorScheme]);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme) {
        setTheme(savedTheme as ThemeType);
      }
    } catch (error) {
      console.error('Failed to load theme preference:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSetTheme = async (newTheme: ThemeType) => {
    setTheme(newTheme);
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (error) {
      console.error('Failed to save theme preference:', error);
    }
  };

  const toggleTheme = () => {
    if (theme === 'system') {
      handleSetTheme(systemColorScheme === 'dark' ? 'light' : 'dark');
    } else {
      handleSetTheme(theme === 'dark' ? 'light' : 'dark');
    }
  };

  const colors = isDarkMode ? darkColors : lightColors;

  const value = {
    theme,
    isDarkMode,
    setTheme: handleSetTheme,
    toggleTheme,
    colors,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};