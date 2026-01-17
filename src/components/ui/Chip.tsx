/**
 * Chip Component
 * For suggestion chips, tags, and follow-up options
 */

import React from 'react';
import { StyleSheet, ViewStyle, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { borderRadius, dimensions } from '@/theme/spacing';
import { shadows } from '@/theme/shadows';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ChipVariant = 'default' | 'selected' | 'premium' | 'outline';

interface ChipProps {
  label: string;
  onPress?: () => void;
  variant?: ChipVariant;
  selected?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  locked?: boolean;
  style?: ViewStyle;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  onPress,
  variant = 'default',
  selected = false,
  disabled = false,
  icon,
  locked = false,
  style,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (!disabled) {
      scale.value = withSpring(0.95, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    if (!disabled && onPress) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const variantStyles = getVariantStyles(variant, selected, disabled);

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        styles.container,
        variantStyles.container,
        animatedStyle,
        style,
      ]}
    >
      {icon && <>{icon}</>}
      <Text
        variant="labelMedium"
        color={variantStyles.textColor}
        style={icon ? styles.labelWithIcon : undefined}
      >
        {label}
      </Text>
      {locked && (
        <Text variant="caption" color={colors.charcoal[400]} style={styles.lockIcon}>
          🔒
        </Text>
      )}
    </AnimatedPressable>
  );
};

const getVariantStyles = (variant: ChipVariant, selected: boolean, disabled: boolean) => {
  if (disabled) {
    return {
      container: {
        backgroundColor: colors.charcoal[800],
        borderColor: colors.charcoal[700],
      },
      textColor: colors.charcoal[500],
    };
  }

  if (selected) {
    return {
      container: {
        backgroundColor: colors.transparent.gold20,
        borderColor: colors.gold[400],
        ...shadows.sm,
      },
      textColor: colors.gold[300],
    };
  }

  switch (variant) {
    case 'premium':
      return {
        container: {
          backgroundColor: colors.transparent.gold10,
          borderColor: colors.gold[500],
        },
        textColor: colors.gold[300],
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderColor: colors.charcoal[600],
        },
        textColor: colors.text.secondary,
      };
    default:
      return {
        container: {
          backgroundColor: colors.charcoal[700],
          borderColor: colors.charcoal[600],
        },
        textColor: colors.text.primary,
      };
  }
};

// Suggestion Chips Row Component
interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
  style?: ViewStyle;
}

export const SuggestionChips: React.FC<SuggestionChipsProps> = ({
  suggestions,
  onSelect,
  style,
}) => {
  return (
    <Animated.ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent, style]}
    >
      {suggestions.map((suggestion, index) => (
        <Chip
          key={index}
          label={suggestion}
          onPress={() => onSelect(suggestion)}
          style={styles.suggestionChip}
        />
      ))}
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: borderRadius.chip,
    borderWidth: 1,
    height: dimensions.chipHeight,
  },
  labelWithIcon: {
    marginLeft: 6,
  },
  lockIcon: {
    marginLeft: 6,
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 8,
  },
  suggestionChip: {
    marginRight: 0,
  },
});

export default Chip;
