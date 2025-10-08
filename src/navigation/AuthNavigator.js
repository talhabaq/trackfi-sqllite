import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import AuthScreen from '../screens/auth/AuthScreen';
import EmailVerification from '../screens/auth/EmailVerification';
import Profile from '../screens/auth/Profile';
import PersonalInfo from '../screens/auth/PersonalInfo';

const Stack = createStackNavigator();

const AuthNavigator = ({ setIsLoggedIn }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="AuthScreen">
        {props => <AuthScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Stack.Screen>
      <Stack.Screen name="EmailVerification" component={EmailVerification} />
      <Stack.Screen name="Profile" component={Profile} />
      <Stack.Screen name="PersonalInfo" component={PersonalInfo} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;
