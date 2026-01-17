/**
 * App Store - Global State Management
 * Using Zustand for simple, performant state management
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Types
interface User {
  id: string;
  name?: string;
  email?: string;
  createdAt: string;
}

interface Subscription {
  isActive: boolean;
  plan: 'free' | 'premium' | 'unlimited';
  expiresAt?: string;
}

interface DailyCard {
  date: string;
  cardId: string;
  cardName: string;
  isRevealed: boolean;
  interpretation?: string;
}

interface Reading {
  id: string;
  date: string;
  type: 'daily' | 'question' | 'three-card' | 'voice';
  cards: {
    cardId: string;
    cardName: string;
    position?: string;
    isReversed: boolean;
    interpretation: string;
  }[];
  question?: string;
  summary?: string;
}

interface Reader {
  id: string;
  name: string;
  avatar?: string;
  specialty: string;
  description: string;
  voiceStyle: string;
}

interface AppState {
  // User
  user: User | null;
  isAuthenticated: boolean;
  hasCompletedOnboarding: boolean;

  // Subscription
  subscription: Subscription;

  // Daily Card
  dailyCard: DailyCard | null;

  // Reading History
  readings: Reading[];

  // Reader Selection
  selectedReader: Reader | null;
  readers: Reader[];

  // Voice Mode
  isVoiceModeActive: boolean;
  isSpeaking: boolean;
  isListening: boolean;

  // UI State
  isLoading: boolean;
  currentScreen: string;

  // Actions
  setUser: (user: User | null) => void;
  setAuthenticated: (value: boolean) => void;
  completeOnboarding: () => void;
  setSubscription: (subscription: Subscription) => void;
  setDailyCard: (card: DailyCard) => void;
  revealDailyCard: (interpretation: string) => void;
  addReading: (reading: Reading) => void;
  setSelectedReader: (reader: Reader) => void;
  setVoiceMode: (active: boolean) => void;
  setSpeaking: (speaking: boolean) => void;
  setListening: (listening: boolean) => void;
  setLoading: (loading: boolean) => void;
  setCurrentScreen: (screen: string) => void;
  reset: () => void;
}

// Default readers
const defaultReaders: Reader[] = [
  {
    id: 'zora',
    name: 'Zora Rue',
    specialty: 'Intuitive Guidance',
    description: 'A gentle, wise guide who helps you find clarity in life\'s quiet moments.',
    voiceStyle: 'Calm and reassuring',
  },
  {
    id: 'luna',
    name: 'Luna Vesper',
    specialty: 'Emotional Healing',
    description: 'Specializes in matters of the heart and emotional well-being.',
    voiceStyle: 'Warm and compassionate',
  },
  {
    id: 'orion',
    name: 'Orion Grey',
    specialty: 'Career & Life Path',
    description: 'Focused on professional growth and life direction.',
    voiceStyle: 'Direct and insightful',
  },
];

const initialState = {
  user: null,
  isAuthenticated: false,
  hasCompletedOnboarding: false,
  subscription: {
    isActive: false,
    plan: 'free' as const,
  },
  dailyCard: null,
  readings: [],
  selectedReader: defaultReaders[0],
  readers: defaultReaders,
  isVoiceModeActive: false,
  isSpeaking: false,
  isListening: false,
  isLoading: false,
  currentScreen: 'Welcome',
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState,

      setUser: (user) => set({ user, isAuthenticated: !!user }),

      setAuthenticated: (isAuthenticated) => set({ isAuthenticated }),

      completeOnboarding: () => set({ hasCompletedOnboarding: true }),

      setSubscription: (subscription) => set({ subscription }),

      setDailyCard: (dailyCard) => set({ dailyCard }),

      revealDailyCard: (interpretation) =>
        set((state) => ({
          dailyCard: state.dailyCard
            ? { ...state.dailyCard, isRevealed: true, interpretation }
            : null,
        })),

      addReading: (reading) =>
        set((state) => ({
          readings: [reading, ...state.readings].slice(0, 100), // Keep last 100
        })),

      setSelectedReader: (selectedReader) => set({ selectedReader }),

      setVoiceMode: (isVoiceModeActive) => set({ isVoiceModeActive }),

      setSpeaking: (isSpeaking) => set({ isSpeaking }),

      setListening: (isListening) => set({ isListening }),

      setLoading: (isLoading) => set({ isLoading }),

      setCurrentScreen: (currentScreen) => set({ currentScreen }),

      reset: () => set(initialState),
    }),
    {
      name: 'zora-rue-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        subscription: state.subscription,
        dailyCard: state.dailyCard,
        readings: state.readings,
        selectedReader: state.selectedReader,
      }),
    }
  )
);

export default useAppStore;
