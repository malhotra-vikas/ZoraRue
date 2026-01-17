/**
 * Navigation Types
 */

import { NavigatorScreenParams } from '@react-navigation/native';

// Root Navigator
export type RootStackParamList = {
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Modal: ModalStackParamList;
};

// Onboarding Stack
export type OnboardingStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Signup: undefined;
  IntentSelection: undefined;
  Education: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Discover: NavigatorScreenParams<DiscoverStackParamList>;
  History: undefined;
  Settings: undefined;
};

// Home Stack (Daily Card, Reading)
export type HomeStackParamList = {
  DailyCard: undefined;
  Reading: { type: 'daily' | 'question' | 'voice' };
  Chat: { readerId?: string };
  Voice: { readerId?: string };
};

// Discover Stack (Readers)
export type DiscoverStackParamList = {
  ReaderList: undefined;
  ReaderProfile: { readerId: string };
};

// Modal Stack
export type ModalStackParamList = {
  Paywall: { source?: string };
  PowerUp: { type: string };
  CardDetail: { cardId: string; cardName: string };
};

// Screen Props
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
