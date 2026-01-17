/**
 * Onboarding Navigator
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@/theme/colors';
import { OnboardingStackParamList } from './types';

// Screens
import WelcomeScreen from '@/screens/onboarding/WelcomeScreen';
import LoginScreen from '@/screens/onboarding/LoginScreen';
import SignupScreen from '@/screens/onboarding/SignupScreen';
import IntentSelectionScreen from '@/screens/onboarding/IntentSelectionScreen';
import EducationScreen from '@/screens/onboarding/EducationScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export const OnboardingNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Welcome"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: colors.background.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
      <Stack.Screen name="IntentSelection" component={IntentSelectionScreen} />
      <Stack.Screen name="Education" component={EducationScreen} />
    </Stack.Navigator>
  );
};

export default OnboardingNavigator;
