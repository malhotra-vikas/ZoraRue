/**
 * Main Tab Navigator
 */

import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import { Text } from '@/components/ui';
import { colors } from '@/theme/colors';
import { dimensions, spacing } from '@/theme/spacing';
import {
  MainTabParamList,
  HomeStackParamList,
  DiscoverStackParamList,
} from './types';

// Home Stack Screens
import DailyCardScreen from '@/screens/home/DailyCardScreen';
import ReadingScreen from '@/screens/home/ReadingScreen';
import ChatScreen from '@/screens/home/ChatScreen';
import VoiceScreen from '@/screens/home/VoiceScreen';

// Discover Stack Screens
import ReaderListScreen from '@/screens/discover/ReaderListScreen';
import ReaderProfileScreen from '@/screens/discover/ReaderProfileScreen';

// Utility Screens
import HistoryScreen from '@/screens/utility/HistoryScreen';
import SettingsScreen from '@/screens/utility/SettingsScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const DiscoverStack = createNativeStackNavigator<DiscoverStackParamList>();

// Home Stack Navigator
const HomeStackNavigator: React.FC = () => {
  return (
    <HomeStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.primary },
      }}
    >
      <HomeStack.Screen name="DailyCard" component={DailyCardScreen} />
      <HomeStack.Screen name="Reading" component={ReadingScreen} />
      <HomeStack.Screen name="Chat" component={ChatScreen} />
      <HomeStack.Screen name="Voice" component={VoiceScreen} />
    </HomeStack.Navigator>
  );
};

// Discover Stack Navigator
const DiscoverStackNavigator: React.FC = () => {
  return (
    <DiscoverStack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.primary },
      }}
    >
      <DiscoverStack.Screen name="ReaderList" component={ReaderListScreen} />
      <DiscoverStack.Screen name="ReaderProfile" component={ReaderProfileScreen} />
    </DiscoverStack.Navigator>
  );
};

// Tab Bar Icons
const TabIcon: React.FC<{ name: string; focused: boolean; icon: string }> = ({
  name,
  focused,
  icon,
}) => (
  <View style={styles.tabIconContainer}>
    <Text
      variant="headingMedium"
      style={[styles.tabIcon, { opacity: focused ? 1 : 0.5 }]}
    >
      {icon}
    </Text>
    <Text
      variant="caption"
      color={focused ? 'accent' : 'tertiary'}
      style={styles.tabLabel}
    >
      {name}
    </Text>
  </View>
);

// Custom Tab Bar
const CustomTabBar: React.FC<any> = ({ state, navigation }) => {
  const insets = useSafeAreaInsets();

  const tabs = [
    { name: 'Home', icon: '✧', route: 'Home' },
    { name: 'Discover', icon: '◇', route: 'Discover' },
    { name: 'History', icon: '☽', route: 'History' },
    { name: 'Settings', icon: '⚙', route: 'Settings' },
  ];

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom + 8 }]}>
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;

        const onPress = async () => {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          if (!isFocused) {
            navigation.navigate(tab.route);
          }
        };

        return (
          <Pressable
            key={tab.route}
            onPress={onPress}
            style={styles.tabButton}
          >
            <TabIcon name={tab.name} focused={isFocused} icon={tab.icon} />
          </Pressable>
        );
      })}
    </View>
  );
};

export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Discover" component={DiscoverStackNavigator} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
    paddingTop: spacing.sm,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  tabIconContainer: {
    alignItems: 'center',
  },
  tabIcon: {
    color: colors.gold[400],
    fontSize: 24,
  },
  tabLabel: {
    marginTop: spacing.xs,
  },
});

export default MainTabNavigator;
