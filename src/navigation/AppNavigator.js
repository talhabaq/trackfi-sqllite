import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './BottomTabs';
import ExpenseDetail from '../screens/dashboard/ExpenseDetail';
import EditExpense from '../screens/dashboard/EditExpense';
import AddGoal from '../screens/dashboard/AddGoal';
import AddExpense from '../screens/dashboard/AddExpense';
import ManualExpense from '../screens/dashboard/ManualExpense';
const Stack = createStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={BottomTabs} />
      <Stack.Screen
        name="AddExpense"
        component={AddExpense}
        options={{
          presentation: 'transparentModal',
          animation: 'fade',
        }}
      />
      <Stack.Screen name="ExpenseDetail" component={ExpenseDetail} />
      <Stack.Screen name="EditExpense" component={EditExpense} />
      <Stack.Screen name="AddGoal" component={AddGoal} />
      <Stack.Screen name="ManualExpense" component={ManualExpense} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
