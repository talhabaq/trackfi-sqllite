import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import { navigationRef } from './NavigationService';

const RootNavigator = ({ isLoggedIn, setIsLoggedIn }) => {
  const [isFirstLaunch, setIsFirstLaunch] = useState(null); 

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const value = await AsyncStorage.getItem('hasOnboarded');
        if (value === null) {
          setIsFirstLaunch(true);
        } else {
          setIsFirstLaunch(false);
        }
      } catch (e) {
        console.log('Error checking onboarding flag:', e);
        setIsFirstLaunch(false);
      }
    };
    checkOnboarding();
  }, []);

  if (isFirstLaunch === null) return null; 

  return (
    <NavigationContainer ref={navigationRef}>
      {isFirstLaunch ? (
        <OnboardingScreen
          onFinish={async () => {
            await AsyncStorage.setItem('hasOnboarded', 'true');
            setIsFirstLaunch(false);
          }}
        />
      ) : isLoggedIn ? (
        <AppNavigator setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <AuthNavigator setIsLoggedIn={setIsLoggedIn} />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
