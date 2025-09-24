import React, { useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Text,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import Svg, { Path, Defs, ClipPath, Rect } from 'react-native-svg';
import { useTheme } from '../theme/ThemeProvider';

// Screens
import HomeScreen from '../screens/dashboard/HomeScreen';
import ExpenseScreen from '../screens/dashboard/ExpenseScreen';
import StatsScreen from '../screens/dashboard/StatsScreen';
import SettingsScreen from '../screens/dashboard/SettingsScreen';
import AddScreen from '../screens/dashboard/AddScreen';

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
const { width } = Dimensions.get('window');
const height = 70;

const CustomTabBar = ({ state, navigation }) => {
  const theme = useTheme();

  return (
    <View style={{ backgroundColor: 'transparent' }}>
      {/* Background with Mask */}
      <Svg width={width} height={height} style={styles.svgStyle}>
        <Defs>
          <ClipPath id="clip">
            <Path
              d={`
    M0 0
    H${width / 2 - 43}
    A40 43 0 0 0 ${width / 2 + 43} 0
    H${width}
    V${height}
    H0
    Z
  `}
            />
          </ClipPath>
        </Defs>

        <Rect
          width={width}
          height={height}
          fill={theme.card}
          clipPath="url(#clip)"
        />
      </Svg>

      {/* Tab items (excluding Add/FAB) */}
      <View style={[styles.tabBar]}>
        {state.routes.map((route, index) => {
          if (route.name === 'Add') {
            return null; // FAB alag render hoga
          }

          const isFocused = state.index === index;
          const mode = theme.mode;
          let icon = null;
          let label = route.name;

          if (route.name === 'Home') {
            icon = isFocused ? (
              mode === 'light' ? (
                <HomeLightFocused width={24} height={24} />
              ) : (
                <HomeDarkFocused width={24} height={24} />
              )
            ) : (
              <HomeIcon width={24} height={24} />
            );
            label = 'Home';
          }

          if (route.name === 'Expense') {
            icon = isFocused ? (
              mode === 'light' ? (
                <ExpenseLightFocused width={24} height={24} />
              ) : (
                <ExpenseDarkFocused width={24} height={24} />
              )
            ) : (
              <ExpenseIcon width={24} height={24} />
            );
            label = 'All Expense';
          }

          if (route.name === 'Stats') {
            icon = isFocused ? (
              mode === 'light' ? (
                <StatsLightFocused width={24} height={24} />
              ) : (
                <StatsDarkFocused width={24} height={24} />
              )
            ) : (
              <StatsIcon width={24} height={24} />
            );
            label = 'Stats';
          }

          if (route.name === 'Settings') {
            icon = isFocused ? (
              mode === 'light' ? (
                <SettingsLightFocused width={24} height={24} />
              ) : (
                <SettingsDarkFocused width={24} height={24} />
              )
            ) : (
              <SettingsIcon width={24} height={24} />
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
                <Text style={{ color: theme.text, fontSize: 12, marginTop: 4 }}>
                  {label}
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* FAB ko upar render karo */}
      <View style={styles.fabContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Add')}
          style={[styles.fabButton, { backgroundColor: '#16A34A' }]}
        >
          <PlusIcon width={28} height={28} />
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
        tabBarStyle: { backgroundColor: 'transparent', height: 70 },
      });
  }, [navigation]);

  return <AddScreen />;
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Expense" component={ExpenseScreen} />
      <Tab.Screen name="Add" component={AddScreenWrapper} />
      <Tab.Screen name="Stats" component={StatsScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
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
    height: 70,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  fabContainer: {
    position: 'absolute',
    top: -25, // FAB fits inside notch
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  fabButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
