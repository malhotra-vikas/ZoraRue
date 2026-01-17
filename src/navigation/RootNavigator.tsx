/**
 * Root Navigator
 * Main navigation structure for Zora Rue
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { OnboardingNavigator } from './OnboardingNavigator';
import { MainTabNavigator } from './MainTabNavigator';
import { ModalNavigator } from './ModalNavigator';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  const { isAuthenticated, hasCompletedOnboarding } = useAppStore();

  const initialRouteName = isAuthenticated && hasCompletedOnboarding ? 'Main' : 'Onboarding';

  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: colors.gold[400],
          background: colors.background.primary,
          card: colors.background.secondary,
          text: colors.text.primary,
          border: colors.ui.border,
          notification: colors.gold[500],
        },
      }}
    >
      <Stack.Navigator
        initialRouteName={initialRouteName}
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background.primary },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingNavigator} />
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen
          name="Modal"
          component={ModalNavigator}
          options={{
            presentation: 'transparentModal',
            animation: 'fade',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
