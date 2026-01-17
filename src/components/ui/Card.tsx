/**
 * Card Component
 * A flexible container with premium styling
 */

import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
  Pressable,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import { colors } from '@/theme/colors';
import { borderRadius, componentSpacing } from '@/theme/spacing';
import { shadows } from '@/theme/shadows';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type CardVariant = 'default' | 'elevated' | 'glass' | 'outline' | 'gradient';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: 'none' | 'small' | 'medium' | 'large';
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  padding = 'medium',
  onPress,
  disabled = false,
  style,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    if (onPress && !disabled) {
      scale.value = withSpring(0.98, { damping: 15 });
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    if (onPress && !disabled) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const paddingValue = getPaddingValue(padding);
  const variantStyles = getVariantStyles(variant);

  const content = (
    <View style={[styles.content, { padding: paddingValue }]}>
      {children}
    </View>
  );

  if (variant === 'glass') {
    const Container = onPress ? AnimatedPressable : View;
    return (
      <Container
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          animatedStyle,
          styles.base,
          variantStyles.container,
          style,
        ]}
      >
        <BlurView intensity={20} tint="dark" style={styles.blur}>
          {content}
        </BlurView>
      </Container>
    );
  }

  if (variant === 'gradient') {
    const Container = onPress ? AnimatedPressable : View;
    return (
      <Container
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[animatedStyle, style]}
      >
        <LinearGradient
          colors={[colors.background.tertiary, colors.background.secondary]}
          style={[styles.base, variantStyles.container]}
        >
          {content}
        </LinearGradient>
      </Container>
    );
  }

  if (onPress) {
    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          animatedStyle,
          styles.base,
          variantStyles.container,
          style,
        ]}
      >
        {content}
      </AnimatedPressable>
    );
  }

  return (
    <View style={[styles.base, variantStyles.container, style]}>
      {content}
    </View>
  );
};

const getPaddingValue = (padding: CardProps['padding']): number => {
  switch (padding) {
    case 'none':
      return 0;
    case 'small':
      return 12;
    case 'large':
      return 24;
    default:
      return 16;
  }
};

const getVariantStyles = (variant: CardVariant) => {
  switch (variant) {
    case 'elevated':
      return {
        container: {
          backgroundColor: colors.background.tertiary,
          ...shadows.lg,
        },
      };
    case 'glass':
      return {
        container: {
          backgroundColor: colors.transparent.white10,
          overflow: 'hidden' as const,
        },
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.ui.border,
        },
      };
    case 'gradient':
      return {
        container: {
          ...shadows.md,
        },
      };
    default:
      return {
        container: {
          backgroundColor: colors.background.secondary,
          ...shadows.sm,
        },
      };
  }
};

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.card,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
  },
  blur: {
    flex: 1,
  },
});

export default Card;
