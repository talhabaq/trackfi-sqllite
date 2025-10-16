import React, { useState } from 'react';
import { StatusBar, Platform } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import { SafeAreaView } from 'react-native-safe-area-context';

const AppContent = ({ isLoggedIn, setIsLoggedIn }) => {
  const { isDark, background } = useTheme();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: background,
      }}
    >
      <StatusBar
        backgroundColor="transparent"
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />
      <RootNavigator isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </SafeAreaView>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <ThemeProvider>
      <AppContent isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </ThemeProvider>
  );
}
