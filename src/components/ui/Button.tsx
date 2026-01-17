/**
 * Premium Button Component
 * Supports primary, secondary, ghost, and premium variants
 */

import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { borderRadius, componentSpacing, dimensions } from '@/theme/spacing';
import { shadows, glows } from '@/theme/shadows';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'premium' | 'outline';
type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  style,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    if (disabled || loading) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const sizeStyles = getSizeStyles(size);
  const variantStyles = getVariantStyles(variant, disabled);

  const content = (
    <>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'ghost' || variant === 'outline' ? colors.gold[300] : colors.text.inverse}
        />
      ) : (
        <>
          {icon && iconPosition === 'left' && icon}
          <Text
            variant={size === 'small' ? 'buttonSmall' : size === 'large' ? 'buttonLarge' : 'buttonMedium'}
            color={variantStyles.textColor}
            style={icon ? { marginLeft: iconPosition === 'left' ? 8 : 0, marginRight: iconPosition === 'right' ? 8 : 0 } : undefined}
          >
            {title}
          </Text>
          {icon && iconPosition === 'right' && icon}
        </>
      )}
    </>
  );

  if (variant === 'premium') {
    return (
      <AnimatedTouchable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={0.9}
        style={[
          animatedStyle,
          fullWidth && styles.fullWidth,
          style,
        ]}
      >
        <LinearGradient
          colors={disabled
            ? [colors.charcoal[600], colors.charcoal[700]]
            : [colors.gold[400], colors.amber[500], colors.gold[400]]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.base,
            sizeStyles,
            !disabled && glows.gold,
          ]}
        >
          {content}
        </LinearGradient>
      </AnimatedTouchable>
    );
  }

  return (
    <AnimatedTouchable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        animatedStyle,
        styles.base,
        sizeStyles,
        variantStyles.container,
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {content}
    </AnimatedTouchable>
  );
};

const getSizeStyles = (size: ButtonSize): ViewStyle => {
  switch (size) {
    case 'small':
      return {
        paddingVertical: 10,
        paddingHorizontal: 16,
        minHeight: 40,
      };
    case 'large':
      return {
        paddingVertical: 18,
        paddingHorizontal: 32,
        minHeight: 60,
      };
    default:
      return {
        paddingVertical: 14,
        paddingHorizontal: 24,
        minHeight: 50,
      };
  }
};

const getVariantStyles = (variant: ButtonVariant, disabled: boolean) => {
  if (disabled) {
    return {
      container: {
        backgroundColor: colors.charcoal[700],
      },
      textColor: colors.charcoal[400],
    };
  }

  switch (variant) {
    case 'secondary':
      return {
        container: {
          backgroundColor: colors.charcoal[700],
        },
        textColor: colors.text.primary,
      };
    case 'ghost':
      return {
        container: {
          backgroundColor: 'transparent',
        },
        textColor: colors.gold[300],
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.gold[300],
        },
        textColor: colors.gold[300],
      };
    case 'premium':
      return {
        container: {},
        textColor: colors.text.inverse,
      };
    default: // primary
      return {
        container: {
          backgroundColor: colors.amber[500],
          ...shadows.md,
        },
        textColor: colors.text.inverse,
      };
  }
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.button,
  },
  fullWidth: {
    width: '100%',
  },
});

export default Button;
