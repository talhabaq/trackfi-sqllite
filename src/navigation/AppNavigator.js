import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import BottomTabs from './BottomTabs';
import ExpenseDetail from '../screens/dashboard/ExpenseDetail';
import EditExpense from '../screens/dashboard/EditExpense';
import AddGoal from '../screens/dashboard/AddGoal';
import AddExpense from '../screens/dashboard/AddExpense';
import ManualExpense from '../screens/dashboard/ManualExpense';
import VoiceEntry from '../screens/dashboard/VoiceEntry';
import Analytics from '../screens/dashboard/Analytics';
import GoalsScreen from '../screens/dashboard/GoalsScreen';
import ProfileSetting from '../screens/dashboard/ProfileSetting';
import AIEmailTracking from '../screens/dashboard/AIEmailTracking';
import ExpenseScreen from '../screens/dashboard/ExpenseScreen';
const Stack = createStackNavigator();

const AppNavigator = ({ setIsLoggedIn }) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs">
        {props => <BottomTabs {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Stack.Screen>

      <Stack.Screen
        name="AddExpense"
        component={AddExpense}
        options={{
          presentation: 'transparentModal',
          animation: 'fade',
        }}
      />

      <Stack.Screen name="ExpenseDetail" component={ExpenseDetail} />
      <Stack.Screen name="ExpenseScreen" component={ExpenseScreen} />
      <Stack.Screen name="EditExpense" component={EditExpense} />
      <Stack.Screen name="AddGoal" component={AddGoal} />
      <Stack.Screen name="ManualExpense" component={ManualExpense} />
      <Stack.Screen name="VoiceEntry" component={VoiceEntry} />
      <Stack.Screen name="Analytics" component={Analytics} />
      <Stack.Screen name="GoalsScreen" component={GoalsScreen} />
      <Stack.Screen name="ProfileSetting" component={ProfileSetting} />
      <Stack.Screen name="AIEmailTracking" component={AIEmailTracking} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
