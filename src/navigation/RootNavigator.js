import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import AppNavigator from './AppNavigator';
import { navigationRef } from './NavigationService';

const RootNavigator = ({ isLoggedIn, setIsLoggedIn }) => {
  return (
    <NavigationContainer ref={navigationRef}>
      {isLoggedIn ? (
        <AppNavigator setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <AuthNavigator setIsLoggedIn={setIsLoggedIn} />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
