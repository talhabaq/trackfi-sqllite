import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './BottomTabs';
import ExpenseDetail from '../screens/dashboard/ExpenseDetail';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetail} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
