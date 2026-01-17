/**
 * Zora Rue Color System
 *
 * Design Direction: Mystical but modern, calm, cinematic, premium
 * Visual Cues: Candlelight, soft shadows, warm amber, muted gold, deep charcoal
 */

export const colors = {
  // Primary Background Colors (Dark Mode First)
  background: {
    primary: '#0D0D0F',      // Deep black - main background
    secondary: '#141416',    // Slightly lighter - cards, modals
    tertiary: '#1A1A1E',     // Elevated surfaces
    elevated: '#222226',     // Highest elevation
  },

  // Candlelight & Amber Tones
  amber: {
    50: '#FFF8E6',
    100: '#FFEFC2',
    200: '#FFE499',
    300: '#FFD666',
    400: '#FFC940',
    500: '#E5A91A',           // Primary amber
    600: '#CC8F00',
    700: '#A67300',
    800: '#805900',
    900: '#664700',
  },

  // Muted Gold Palette
  gold: {
    50: '#FBF7EF',
    100: '#F5EBD6',
    200: '#E8D5A8',
    300: '#D4B978',           // Muted gold - accent
    400: '#C9A54E',
    500: '#B08D3A',
    600: '#8C7030',
    700: '#6B5625',
    800: '#4D3E1C',
    900: '#362C14',
  },

  // Deep Charcoal Grays
  charcoal: {
    50: '#F5F5F6',
    100: '#E5E5E7',
    200: '#CCCCCE',
    300: '#9999A0',
    400: '#666670',
    500: '#4D4D54',
    600: '#3D3D43',
    700: '#2D2D32',           // Border color
    800: '#1D1D21',
    900: '#0D0D0F',
  },

  // Text Colors
  text: {
    primary: '#F5F5F6',       // Main text - off-white
    secondary: '#9999A0',     // Secondary text - muted
    tertiary: '#666670',      // Disabled/hint text
    accent: '#D4B978',        // Gold accent text
    inverse: '#0D0D0F',       // Text on light backgrounds
  },

  // Mystical Accent Colors
  mystical: {
    purple: '#6B5B8C',        // Deep mystical purple
    purpleLight: '#8B7BAC',
    blue: '#4A6B8C',          // Night sky blue
    blueLight: '#6A8BAC',
    rose: '#8C5B6B',          // Dusky rose
    roseLight: '#AC7B8B',
  },

  // Semantic Colors
  semantic: {
    success: '#4A8C5B',
    successLight: '#6BAC7B',
    warning: '#8C7B4A',
    warningLight: '#AC9B6A',
    error: '#8C4A4A',
    errorLight: '#AC6A6A',
    info: '#4A6B8C',
    infoLight: '#6A8BAC',
  },

  // UI Element Colors
  ui: {
    border: '#2D2D32',
    borderLight: '#3D3D43',
    divider: '#1D1D21',
    overlay: 'rgba(0, 0, 0, 0.7)',
    overlayLight: 'rgba(0, 0, 0, 0.5)',
    shimmer: 'rgba(212, 185, 120, 0.1)',
    glow: 'rgba(229, 169, 26, 0.3)',
  },

  // Gradient Presets
  gradients: {
    candlelight: ['#0D0D0F', '#1A1A1E', '#222226'],
    goldShimmer: ['rgba(212, 185, 120, 0)', 'rgba(212, 185, 120, 0.1)', 'rgba(212, 185, 120, 0)'],
    mysticalPurple: ['#0D0D0F', '#1A1520', '#0D0D0F'],
    warmGlow: ['rgba(229, 169, 26, 0)', 'rgba(229, 169, 26, 0.15)', 'rgba(229, 169, 26, 0)'],
    cardFace: ['#1A1A1E', '#141416'],
    cardBack: ['#2D2D32', '#1A1A1E', '#2D2D32'],
  },

  // Transparent variants
  transparent: {
    white10: 'rgba(255, 255, 255, 0.1)',
    white20: 'rgba(255, 255, 255, 0.2)',
    white50: 'rgba(255, 255, 255, 0.5)',
    black50: 'rgba(0, 0, 0, 0.5)',
    black70: 'rgba(0, 0, 0, 0.7)',
    gold10: 'rgba(212, 185, 120, 0.1)',
    gold20: 'rgba(212, 185, 120, 0.2)',
    amber10: 'rgba(229, 169, 26, 0.1)',
    amber20: 'rgba(229, 169, 26, 0.2)',
  },
} as const;

export type ColorToken = typeof colors;
