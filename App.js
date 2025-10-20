import React, { useState, useEffect } from 'react';
import { StatusBar, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import RootNavigator from './src/navigation/RootNavigator';
import { initDB, initSessionTable, getSession } from './src/utils/database';
import FlashMessage from 'react-native-flash-message';

const AppContent = ({ isLoggedIn, setIsLoggedIn }) => {
  const { isDark, background } = useTheme();
  const [loading, setLoading] = useState(true); // ⏳ show loader while checking session

  useEffect(() => {
    const initApp = async () => {
      try {
        // ✅ Initialize database and session table
        await initDB();
        await initSessionTable();

        // ✅ Check if user session exists
        const email = await getSession();
        if (email) setIsLoggedIn(true);
      } catch (error) {
        console.error('⚠️ App init error:', error);
      } finally {
        setLoading(false);
      }
    };

    initApp();
  }, []);

  // ⏳ Show loader while checking session
  if (loading) {
    return (
      <SafeAreaView
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: background,
        }}
      >
        <ActivityIndicator size="large" color={isDark ? '#fff' : '#000'} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: background }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      {/* ✅ Pass both props for navigation and session control */}
      <RootNavigator isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {/* ✅ Flash message container */}
      <FlashMessage position="top" floating />
    </SafeAreaView>
  );
};

// ---------- Root App ----------
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <ThemeProvider>
      <AppContent isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </ThemeProvider>
  );
}
