import React, { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from 'react-native';
import colors from './colors';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const scheme = useColorScheme();
  const [isDark, setIsDark] = useState(scheme === 'dark');

  // jab system ki theme change ho to sync bhi kar lo
  useEffect(() => {
    setIsDark(scheme === 'dark');
  }, [scheme]);

  const toggleTheme = () => {
    setIsDark(prev => !prev); // manual toggle
  };

  const theme = isDark ? colors.DarkTheme : colors.LightTheme;

  return (
    <ThemeContext.Provider value={{ ...theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
