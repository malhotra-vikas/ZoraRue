/**
 * Zora Rue Typography System
 *
 * Premium, calm, readable typography optimized for night-time use
 * Serif for mystical headings, sans-serif for clarity
 */

import { Platform, TextStyle } from 'react-native';

// Font families
export const fontFamilies = {
  // Display & Headings - Elegant serif for mystical feel
  serif: Platform.select({
    ios: 'Georgia',
    android: 'serif',
    default: 'Georgia',
  }),
  serifItalic: Platform.select({
    ios: 'Georgia-Italic',
    android: 'serif',
    default: 'Georgia',
  }),

  // Body & UI - Clean sans-serif for readability
  sans: Platform.select({
    ios: 'System',
    android: 'Roboto',
    default: 'System',
  }),
  sansMedium: Platform.select({
    ios: 'System',
    android: 'Roboto-Medium',
    default: 'System',
  }),
  sansBold: Platform.select({
    ios: 'System',
    android: 'Roboto-Bold',
    default: 'System',
  }),

  // Monospace for timestamps
  mono: Platform.select({
    ios: 'Menlo',
    android: 'monospace',
    default: 'monospace',
  }),
} as const;

// Font sizes (in pixels)
export const fontSizes = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 19,
  xl: 22,
  '2xl': 26,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

// Line heights (multipliers)
export const lineHeights = {
  tight: 1.2,
  snug: 1.35,
  normal: 1.5,
  relaxed: 1.65,
  loose: 1.8,
} as const;

// Letter spacing
export const letterSpacing = {
  tighter: -0.5,
  tight: -0.25,
  normal: 0,
  wide: 0.5,
  wider: 1,
  widest: 2,
} as const;

// Pre-composed text styles
export const textStyles: Record<string, TextStyle> = {
  // Display styles - for hero text and card names
  displayLarge: {
    fontFamily: fontFamilies.serif,
    fontSize: fontSizes['5xl'],
    lineHeight: fontSizes['5xl'] * lineHeights.tight,
    letterSpacing: letterSpacing.tight,
    fontWeight: '400',
  },
  displayMedium: {
    fontFamily: fontFamilies.serif,
    fontSize: fontSizes['4xl'],
    lineHeight: fontSizes['4xl'] * lineHeights.tight,
    letterSpacing: letterSpacing.tight,
    fontWeight: '400',
  },
  displaySmall: {
    fontFamily: fontFamilies.serif,
    fontSize: fontSizes['3xl'],
    lineHeight: fontSizes['3xl'] * lineHeights.snug,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },

  // Heading styles
  headingLarge: {
    fontFamily: fontFamilies.serif,
    fontSize: fontSizes['2xl'],
    lineHeight: fontSizes['2xl'] * lineHeights.snug,
    letterSpacing: letterSpacing.normal,
    fontWeight: '500',
  },
  headingMedium: {
    fontFamily: fontFamilies.serif,
    fontSize: fontSizes.xl,
    lineHeight: fontSizes.xl * lineHeights.snug,
    letterSpacing: letterSpacing.normal,
    fontWeight: '500',
  },
  headingSmall: {
    fontFamily: fontFamilies.sans,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.snug,
    letterSpacing: letterSpacing.normal,
    fontWeight: '600',
  },

  // Body styles - optimized for reading
  bodyLarge: {
    fontFamily: fontFamilies.sans,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.relaxed,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: fontFamilies.sans,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.relaxed,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },
  bodySmall: {
    fontFamily: fontFamilies.sans,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.relaxed,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },

  // Label styles
  labelLarge: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontWeight: '500',
  },
  labelMedium: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontWeight: '500',
  },
  labelSmall: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    letterSpacing: letterSpacing.wider,
    fontWeight: '500',
    textTransform: 'uppercase',
  },

  // Caption styles
  caption: {
    fontFamily: fontFamilies.sans,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },
  captionMono: {
    fontFamily: fontFamilies.mono,
    fontSize: fontSizes.xs,
    lineHeight: fontSizes.xs * lineHeights.normal,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
  },

  // Button text
  buttonLarge: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontWeight: '600',
  },
  buttonMedium: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.base,
    lineHeight: fontSizes.base * lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontWeight: '600',
  },
  buttonSmall: {
    fontFamily: fontFamilies.sansMedium,
    fontSize: fontSizes.sm,
    lineHeight: fontSizes.sm * lineHeights.normal,
    letterSpacing: letterSpacing.wide,
    fontWeight: '600',
  },

  // Mystical/Italic styles for readings
  mystical: {
    fontFamily: fontFamilies.serifItalic,
    fontSize: fontSizes.md,
    lineHeight: fontSizes.md * lineHeights.loose,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
    fontStyle: 'italic',
  },
  quote: {
    fontFamily: fontFamilies.serifItalic,
    fontSize: fontSizes.lg,
    lineHeight: fontSizes.lg * lineHeights.relaxed,
    letterSpacing: letterSpacing.normal,
    fontWeight: '400',
    fontStyle: 'italic',
  },
} as const;

export type TextStyleKey = keyof typeof textStyles;
