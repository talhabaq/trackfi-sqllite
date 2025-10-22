import React, { useEffect } from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Defs, ClipPath, Rect } from 'react-native-svg';
import { useTheme } from '../theme/ThemeProvider';

// Responsive screen
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

// Screens
import HomeScreen from '../screens/dashboard/HomeScreen';
import ExpenseScreen from '../screens/dashboard/ExpenseScreen';
import StatsScreen from '../screens/dashboard/StatsScreen';
import SettingsScreen from '../screens/dashboard/SettingsScreen';
import AddExpense from '../screens/dashboard/AddExpense';

// Icons
import HomeIcon from '../assets/svgs/home-unfocused.svg';
import ExpenseIcon from '../assets/svgs/expense-unfocused.svg';
import StatsIcon from '../assets/svgs/stats-unfocused.svg';
import SettingsIcon from '../assets/svgs/settings-unfocused.svg';

import HomeLightFocused from '../assets/svgs/home-focused.svg';
import ExpenseLightFocused from '../assets/svgs/expense-focused.svg';
import StatsLightFocused from '../assets/svgs/stats-focused.svg';
import SettingsLightFocused from '../assets/svgs/settings-focused.svg';

import HomeDarkFocused from '../assets/svgs/home-dark.svg';
import ExpenseDarkFocused from '../assets/svgs/expense-dark.svg';
import StatsDarkFocused from '../assets/svgs/stats-dark.svg';
import SettingsDarkFocused from '../assets/svgs/settings-dark.svg';

// FAB icon
import PlusIcon from '../assets/svgs/plus.svg';

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, navigation }) => {
  const theme = useTheme();
  const tabHeight = hp('8%');

  return (
    <View style={{ backgroundColor: 'transparent' }}>
      {/* Background with Mask */}
      <Svg width={wp('100%')} height={tabHeight} style={styles.svgStyle}>
        {/* Tab background */}
        <Rect width={wp('100%')} height={tabHeight} fill={theme.background} />

        {/* Curve cut-out overlay */}
        <Path
          d={`
      M0 0
      H${wp('50%') - wp('11%')}
      A${wp('10%')} ${hp('6%')} 0 0 0 ${wp('50%') + wp('11%')} 0
      H${wp('100%')}
      V${tabHeight}
      H0
      Z
    `}
          fill={theme.tabbg}
        />
      </Svg>

      {/* Tab items */}
      <View style={[styles.tabBar, { height: tabHeight }]}>
        {state.routes.map((route, index) => {
          if (route.name === 'Add') return null;

          const isFocused = state.index === index;
          const mode = theme.mode;
          let icon = null;
          let label = route.name;

          if (route.name === 'Home') {
            icon = isFocused ? (
              mode === 'light' ? (
                <HomeLightFocused width={wp('6%')} height={wp('6%')} />
              ) : (
                <HomeDarkFocused width={wp('6%')} height={wp('6%')} />
              )
            ) : (
              <HomeIcon width={wp('6%')} height={wp('6%')} />
            );
            label = 'Home';
          }

          if (route.name === 'Expense') {
            icon = isFocused ? (
              mode === 'light' ? (
                <ExpenseLightFocused width={wp('6%')} height={wp('6%')} />
              ) : (
                <ExpenseDarkFocused width={wp('6%')} height={wp('6%')} />
              )
            ) : (
              <ExpenseIcon width={wp('6%')} height={wp('6%')} />
            );
            label = 'All Expense';
          }

          if (route.name === 'Stats') {
            icon = isFocused ? (
              mode === 'light' ? (
                <StatsLightFocused width={wp('6%')} height={wp('6%')} />
              ) : (
                <StatsDarkFocused width={wp('6%')} height={wp('6%')} />
              )
            ) : (
              <StatsIcon width={wp('6%')} height={wp('6%')} />
            );
            label = 'Stats';
          }

          if (route.name === 'Settings') {
            icon = isFocused ? (
              mode === 'light' ? (
                <SettingsLightFocused width={wp('6%')} height={wp('6%')} />
              ) : (
                <SettingsDarkFocused width={wp('6%')} height={wp('6%')} />
              )
            ) : (
              <SettingsIcon width={wp('6%')} height={wp('6%')} />
            );
            label = 'Settings';
          }

          return (
            <TouchableOpacity
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={styles.tabItem}
            >
              {icon}
              {isFocused && (
                <Text
                  style={{
                    color: theme.text,
                    fontSize: wp('3.2%'),
                    marginTop: hp('0.5%'),
                  }}
                >
                  {label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FAB */}
      <View style={[styles.fabContainer, { top: -hp('3.5%') }]}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Add')}
          style={[styles.fabButton, { backgroundColor: '#16A34A' }]}
        >
          <PlusIcon width={wp('7.5%')} height={wp('7.5%')} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const AddScreenWrapper = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const parent = navigation.getParent();
    parent?.setOptions({ tabBarStyle: { display: 'none' } });
    return () =>
      parent?.setOptions({
        tabBarStyle: { backgroundColor: 'transparent', height: hp('9%') },
      });
  }, [navigation]);

  return <AddExpense />;
};

const BottomTabNavigator = ({ setIsLoggedIn }) => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Expense" component={ExpenseScreen} />
      <Tab.Screen name="Add" component={AddScreenWrapper} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Settings">
        {props => <SettingsScreen {...props} setIsLoggedIn={setIsLoggedIn} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  svgStyle: {
    position: 'absolute',
    bottom: 0,
  },
  tabBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  fabContainer: {
    position: 'absolute',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: hp('0.5%') },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  fabButton: {
    width: wp('17%'),
    height: wp('17%'),
    borderRadius: wp('8.5%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
