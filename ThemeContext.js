import React, { createContext, useState, useContext, useEffect } from 'react';
import { useColorScheme } from 'react-native';

const darkTheme = {
  primary: '#058C61',
  primaryLight: '#51B99A',
  primaryBg: '#1A3A2E',
  
  background: '#282828',
  surface: '#333333',
  card: '#3A3A3A',
  
  textPrimary: '#F8F8F8',
  textSecondary: '#D9DDDE',
  textMuted: '#7F8187',
  
  border: '#3A3A3A',
  
  danger: '#B02C43',
  warning: '#CDB263',
  info: '#4A738F',
  success: '#058C61',
  
  white: '#F8F8F8',
  black: '#282828',
  grayLight: '#D9DDDE',
  grayMedium: '#7F8187',
  grayDark: '#3A3A3A',
};

const lightTheme = {
  primary: '#058C61',
  primaryLight: '#51B99A',
  primaryBg: '#E7F0ED',
  
  background: '#F8F8F8',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  
  textPrimary: '#282828',
  textSecondary: '#4A4A4A',
  textMuted: '#7F8187',
  
  border: '#D9DDDE',
  
  danger: '#B02C43',
  warning: '#CDB263',
  info: '#4A738F',
  success: '#058C61',
  
  white: '#FFFFFF',
  black: '#282828',
  grayLight: '#E7F0ED',
  grayMedium: '#7F8187',
  grayDark: '#4A4A4A',
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState(systemColorScheme || 'dark');
  const [isDark, setIsDark] = useState(theme === 'dark');

  useEffect(() => {
    setIsDark(theme === 'dark');
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const colors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ 
      theme, 
      colors, 
      isDark, 
      toggleTheme,
      setTheme 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};