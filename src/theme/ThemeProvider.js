import React, { createContext, useContext } from 'react';
import { useColorScheme } from 'react-native';
import colors from './colors';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const scheme = useColorScheme(); // "light" | "dark"
  const theme = scheme === 'dark' ? colors.DarkTheme : colors.LightTheme;

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
