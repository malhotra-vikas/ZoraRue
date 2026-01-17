/**
 * Zora Rue Spacing & Layout System
 *
 * Consistent spacing for calm, premium layouts
 * Optimized for one-hand mobile usability
 */

// Base spacing unit (4px)
const BASE = 4;

// Spacing scale
export const spacing = {
  none: 0,
  xs: BASE,           // 4px
  sm: BASE * 2,       // 8px
  md: BASE * 3,       // 12px
  lg: BASE * 4,       // 16px
  xl: BASE * 5,       // 20px
  '2xl': BASE * 6,    // 24px
  '3xl': BASE * 8,    // 32px
  '4xl': BASE * 10,   // 40px
  '5xl': BASE * 12,   // 48px
  '6xl': BASE * 16,   // 64px
  '7xl': BASE * 20,   // 80px
  '8xl': BASE * 24,   // 96px
} as const;

// Component-specific spacing
export const componentSpacing = {
  // Screen padding
  screenHorizontal: spacing['2xl'],
  screenVertical: spacing['3xl'],
  screenBottom: spacing['6xl'],  // Extra space for bottom navigation

  // Card padding
  cardPadding: spacing.xl,
  cardPaddingLarge: spacing['2xl'],

  // List items
  listItemPadding: spacing.lg,
  listItemGap: spacing.sm,

  // Buttons
  buttonPaddingHorizontal: spacing['2xl'],
  buttonPaddingVertical: spacing.lg,
  buttonGap: spacing.md,

  // Input fields
  inputPaddingHorizontal: spacing.lg,
  inputPaddingVertical: spacing.md,

  // Modal
  modalPadding: spacing['2xl'],
  modalHeaderGap: spacing.lg,

  // Touch targets (minimum for accessibility)
  touchTargetMin: 44,
  touchTargetLarge: 56,
} as const;

// Border radius
export const borderRadius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,

  // Component-specific
  button: 12,
  buttonSmall: 8,
  card: 16,
  cardLarge: 24,
  input: 12,
  chip: 20,
  modal: 24,
  avatar: 9999,
  tarotCard: 12,
} as const;

// Layout dimensions
export const dimensions = {
  // Bottom tab bar
  tabBarHeight: 80,
  tabBarIconSize: 24,

  // Header
  headerHeight: 56,
  headerHeightLarge: 96,

  // Cards
  tarotCardWidth: 200,
  tarotCardHeight: 320,
  tarotCardWidthSmall: 120,
  tarotCardHeightSmall: 192,

  // Avatars
  avatarSmall: 32,
  avatarMedium: 48,
  avatarLarge: 64,
  avatarXLarge: 96,

  // Reader avatar
  readerAvatar: 80,
  readerAvatarLarge: 120,

  // Voice visualizer
  voiceWaveHeight: 60,

  // Chat bubbles
  chatBubbleMaxWidth: '80%',
  chatAvatarSize: 36,

  // Modal
  modalMaxWidth: 380,

  // Suggestion chips
  chipHeight: 36,
} as const;

// Z-index layers
export const zIndex = {
  base: 0,
  dropdown: 100,
  sticky: 200,
  overlay: 300,
  modal: 400,
  popover: 500,
  tooltip: 600,
  toast: 700,
} as const;

export type SpacingToken = keyof typeof spacing;
export type BorderRadiusToken = keyof typeof borderRadius;
