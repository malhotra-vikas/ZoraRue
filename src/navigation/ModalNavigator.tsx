/**
 * Modal Navigator
 * For paywall, power-ups, and card details
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@/theme/colors';

// Screens
import PaywallScreen from '@/screens/monetization/PaywallScreen';
import PowerUpScreen from '@/screens/monetization/PowerUpScreen';
import CardDetailScreen from '@/screens/modals/CardDetailScreen';

const Stack = createNativeStackNavigator();

export const ModalNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'transparentModal',
        contentStyle: { backgroundColor: 'transparent' },
      }}
    >
      <Stack.Screen name="Paywall" component={PaywallScreen} />
      <Stack.Screen name="PowerUp" component={PowerUpScreen} />
      <Stack.Screen name="CardDetail" component={CardDetailScreen} />
    </Stack.Navigator>
  );
};

export default ModalNavigator;
