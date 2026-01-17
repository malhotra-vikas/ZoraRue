/**
 * Zora Rue Design System
 *
 * A complete design system for a premium, mystical tarot experience
 * Dark mode first, optimized for night-time emotional use
 */

export * from './colors';
export * from './typography';
export * from './spacing';
export * from './shadows';

import { colors } from './colors';
import { fontFamilies, fontSizes, lineHeights, letterSpacing, textStyles } from './typography';
import { spacing, componentSpacing, borderRadius, dimensions, zIndex } from './spacing';
import { shadows, glows } from './shadows';

// Complete theme object
export const theme = {
  colors,
  typography: {
    fontFamilies,
    fontSizes,
    lineHeights,
    letterSpacing,
    textStyles,
  },
  spacing,
  componentSpacing,
  borderRadius,
  dimensions,
  shadows,
  glows,
  zIndex,
} as const;

export type Theme = typeof theme;

// Animation durations (in ms)
export const animations = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,

  // Specific animations
  cardFlip: 600,
  cardDraw: 800,
  fadeIn: 300,
  slideUp: 400,
  pulse: 1500,
  shimmer: 2000,
  voiceWave: 100,
  typingIndicator: 600,
} as const;

// Easing curves
export const easings = {
  easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
  easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
  sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
  mystical: 'cubic-bezier(0.34, 1.56, 0.64, 1)', // Slight overshoot
} as const;

// Haptic feedback types
export const haptics = {
  light: 'light',
  medium: 'medium',
  heavy: 'heavy',
  selection: 'selection',
  success: 'success',
  warning: 'warning',
  error: 'error',
} as const;
