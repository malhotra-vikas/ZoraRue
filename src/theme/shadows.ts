/**
 * Zora Rue Shadow System
 *
 * Soft shadows for depth and mystical atmosphere
 * Warm glows for interactive elements
 */

import { Platform, ViewStyle } from 'react-native';

type ShadowStyle = Pick<ViewStyle, 'shadowColor' | 'shadowOffset' | 'shadowOpacity' | 'shadowRadius' | 'elevation'>;

// Shadow presets
export const shadows: Record<string, ShadowStyle> = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },

  // Subtle shadow for cards
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },

  // Medium shadow for elevated surfaces
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 4,
  },

  // Large shadow for modals
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },

  // Extra large for floating elements
  xl: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 12,
  },

  // Tarot card shadow
  tarotCard: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },

  // Floating card (when drawn)
  tarotCardFloating: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 16,
  },
};

// Glow effects (for iOS - Android uses elevation)
export const glows: Record<string, ShadowStyle> = {
  // Warm amber glow for primary actions
  amber: Platform.select({
    ios: {
      shadowColor: '#E5A91A',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
    },
    android: {
      shadowColor: '#E5A91A',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    default: {},
  }) as ShadowStyle,

  // Gold glow for accents
  gold: Platform.select({
    ios: {
      shadowColor: '#D4B978',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
    },
    android: {
      shadowColor: '#D4B978',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    default: {},
  }) as ShadowStyle,

  // Mystical purple glow
  purple: Platform.select({
    ios: {
      shadowColor: '#6B5B8C',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
    },
    android: {
      shadowColor: '#6B5B8C',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    default: {},
  }) as ShadowStyle,

  // Candlelight flicker effect
  candlelight: Platform.select({
    ios: {
      shadowColor: '#FFC940',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
    },
    android: {
      shadowColor: '#FFC940',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    default: {},
  }) as ShadowStyle,

  // Card selected glow
  cardSelected: Platform.select({
    ios: {
      shadowColor: '#D4B978',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.6,
      shadowRadius: 20,
    },
    android: {
      shadowColor: '#D4B978',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    default: {},
  }) as ShadowStyle,
};

export type ShadowKey = keyof typeof shadows;
export type GlowKey = keyof typeof glows;
