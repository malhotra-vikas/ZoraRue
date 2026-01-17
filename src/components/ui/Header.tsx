/**
 * Header Component
 * App header with navigation and actions
 */

import React from 'react';
import { View, StyleSheet, Pressable, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { dimensions, spacing } from '@/theme/spacing';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  leftAction?: {
    icon: string;
    onPress: () => void;
    label?: string;
  };
  rightAction?: {
    icon: string;
    onPress: () => void;
    label?: string;
  };
  transparent?: boolean;
  blur?: boolean;
  style?: ViewStyle;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  leftAction,
  rightAction,
  transparent = false,
  blur = false,
  style,
}) => {
  const insets = useSafeAreaInsets();

  const handleAction = async (onPress: () => void) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const content = (
    <View style={styles.content}>
      <View style={styles.leftSection}>
        {leftAction && (
          <Pressable
            onPress={() => handleAction(leftAction.onPress)}
            style={styles.actionButton}
          >
            <Text variant="bodyLarge">{leftAction.icon}</Text>
            {leftAction.label && (
              <Text variant="bodyMedium" color="accent" style={styles.actionLabel}>
                {leftAction.label}
              </Text>
            )}
          </Pressable>
        )}
      </View>

      <View style={styles.centerSection}>
        {title && (
          <Text variant="headingSmall" color="primary" align="center" numberOfLines={1}>
            {title}
          </Text>
        )}
        {subtitle && (
          <Text variant="caption" color="secondary" align="center" numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>

      <View style={styles.rightSection}>
        {rightAction && (
          <Pressable
            onPress={() => handleAction(rightAction.onPress)}
            style={styles.actionButton}
          >
            <Text variant="bodyLarge">{rightAction.icon}</Text>
            {rightAction.label && (
              <Text variant="bodyMedium" color="accent" style={styles.actionLabel}>
                {rightAction.label}
              </Text>
            )}
          </Pressable>
        )}
      </View>
    </View>
  );

  if (blur) {
    return (
      <BlurView
        intensity={80}
        tint="dark"
        style={[
          styles.container,
          { paddingTop: insets.top },
          style,
        ]}
      >
        {content}
      </BlurView>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
        !transparent && styles.solidBackground,
        style,
      ]}
    >
      {content}
    </View>
  );
};

// Large Header for main screens
interface LargeHeaderProps {
  title: string;
  subtitle?: string;
  rightAction?: {
    icon: string;
    onPress: () => void;
  };
  style?: ViewStyle;
}

export const LargeHeader: React.FC<LargeHeaderProps> = ({
  title,
  subtitle,
  rightAction,
  style,
}) => {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.largeContainer, { paddingTop: insets.top + spacing.lg }, style]}>
      <View style={styles.largeTitleRow}>
        <View style={styles.largeTitleContent}>
          <Text variant="displaySmall" color="primary">
            {title}
          </Text>
          {subtitle && (
            <Text variant="bodyMedium" color="secondary" style={styles.largeSubtitle}>
              {subtitle}
            </Text>
          )}
        </View>
        {rightAction && (
          <Pressable onPress={rightAction.onPress} style={styles.largeActionButton}>
            <Text variant="headingMedium">{rightAction.icon}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    zIndex: 100,
  },
  solidBackground: {
    backgroundColor: colors.background.primary,
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: dimensions.headerHeight,
    paddingHorizontal: spacing.lg,
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  centerSection: {
    flex: 2,
    alignItems: 'center',
  },
  rightSection: {
    flex: 1,
    alignItems: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.sm,
    minWidth: 44,
    minHeight: 44,
  },
  actionLabel: {
    marginLeft: spacing.xs,
  },
  // Large Header
  largeContainer: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
  },
  largeTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  largeTitleContent: {
    flex: 1,
  },
  largeSubtitle: {
    marginTop: spacing.xs,
  },
  largeActionButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: 22,
    marginLeft: spacing.md,
  },
});

export default Header;
