import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './BottomTabs';
import ExpenseDetail from '../screens/dashboard/ExpenseDetail';
import EditExpense from '../screens/dashboard/EditExpense';
import AddGoal from '../screens/dashboard/AddGoal';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetail} />
      <Stack.Screen name="EditExpense" component={EditExpense} />
      <Stack.Screen name="AddGoal" component={AddGoal} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
