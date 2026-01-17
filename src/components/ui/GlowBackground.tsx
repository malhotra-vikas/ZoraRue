/**
 * GlowBackground Component
 * Animated mystical background with subtle glow effects
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
  interpolate,
} from 'react-native-reanimated';

import { colors } from '@/theme/colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface GlowBackgroundProps {
  variant?: 'default' | 'mystical' | 'candlelight' | 'subtle';
  animated?: boolean;
  children?: React.ReactNode;
  style?: ViewStyle;
}

export const GlowBackground: React.FC<GlowBackgroundProps> = ({
  variant = 'default',
  animated = true,
  children,
  style,
}) => {
  const glowOpacity = useSharedValue(0.3);
  const glowScale = useSharedValue(1);
  const glowRotate = useSharedValue(0);

  useEffect(() => {
    if (animated) {
      // Subtle pulsing glow
      glowOpacity.value = withRepeat(
        withSequence(
          withTiming(0.5, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.3, { duration: 3000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );

      // Slow scale breathing
      glowScale.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 4000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 4000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );

      // Very slow rotation
      glowRotate.value = withRepeat(
        withTiming(360, { duration: 60000, easing: Easing.linear }),
        -1,
        false
      );
    }
  }, [animated]);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
    transform: [
      { scale: glowScale.value },
      { rotate: `${glowRotate.value}deg` },
    ],
  }));

  const gradientColors = getGradientColors(variant);

  return (
    <View style={[styles.container, style]}>
      {/* Base gradient */}
      <LinearGradient
        colors={[colors.background.primary, colors.background.secondary, colors.background.primary]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Animated glow orbs */}
      {animated && (
        <>
          <Animated.View style={[styles.glowOrb, styles.glowOrb1, glowStyle]}>
            <LinearGradient
              colors={gradientColors.orb1}
              style={StyleSheet.absoluteFill}
              start={{ x: 0.5, y: 0.5 }}
              end={{ x: 1, y: 1 }}
            />
          </Animated.View>

          <Animated.View style={[styles.glowOrb, styles.glowOrb2, glowStyle]}>
            <LinearGradient
              colors={gradientColors.orb2}
              style={StyleSheet.absoluteFill}
              start={{ x: 0.5, y: 0.5 }}
              end={{ x: 0, y: 0 }}
            />
          </Animated.View>
        </>
      )}

      {/* Vignette overlay */}
      <LinearGradient
        colors={['transparent', 'transparent', colors.background.primary]}
        style={[StyleSheet.absoluteFill, styles.vignette]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {children}
    </View>
  );
};

// Candlelight Flicker Effect
interface CandlelightProps {
  intensity?: 'low' | 'medium' | 'high';
  style?: ViewStyle;
}

export const Candlelight: React.FC<CandlelightProps> = ({
  intensity = 'medium',
  style,
}) => {
  const flickerOpacity = useSharedValue(0.5);

  useEffect(() => {
    const getIntensityValue = () => {
      switch (intensity) {
        case 'low':
          return { min: 0.4, max: 0.55 };
        case 'high':
          return { min: 0.3, max: 0.7 };
        default:
          return { min: 0.35, max: 0.6 };
      }
    };

    const { min, max } = getIntensityValue();

    // Irregular flickering
    const flicker = () => {
      const duration = 100 + Math.random() * 200;
      const targetOpacity = min + Math.random() * (max - min);
      flickerOpacity.value = withTiming(targetOpacity, { duration });
    };

    const interval = setInterval(flicker, 150);
    return () => clearInterval(interval);
  }, [intensity]);

  const flickerStyle = useAnimatedStyle(() => ({
    opacity: flickerOpacity.value,
  }));

  return (
    <Animated.View style={[styles.candlelight, flickerStyle, style]}>
      <LinearGradient
        colors={['rgba(255, 201, 64, 0.3)', 'rgba(229, 169, 26, 0.1)', 'transparent']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />
    </Animated.View>
  );
};

const getGradientColors = (variant: GlowBackgroundProps['variant']) => {
  switch (variant) {
    case 'mystical':
      return {
        orb1: ['rgba(107, 91, 140, 0.4)', 'rgba(107, 91, 140, 0)'],
        orb2: ['rgba(74, 107, 140, 0.3)', 'rgba(74, 107, 140, 0)'],
      };
    case 'candlelight':
      return {
        orb1: ['rgba(255, 201, 64, 0.3)', 'rgba(255, 201, 64, 0)'],
        orb2: ['rgba(229, 169, 26, 0.2)', 'rgba(229, 169, 26, 0)'],
      };
    case 'subtle':
      return {
        orb1: ['rgba(212, 185, 120, 0.15)', 'rgba(212, 185, 120, 0)'],
        orb2: ['rgba(107, 91, 140, 0.1)', 'rgba(107, 91, 140, 0)'],
      };
    default:
      return {
        orb1: ['rgba(212, 185, 120, 0.25)', 'rgba(212, 185, 120, 0)'],
        orb2: ['rgba(107, 91, 140, 0.2)', 'rgba(107, 91, 140, 0)'],
      };
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  glowOrb: {
    position: 'absolute',
    borderRadius: 9999,
  },
  glowOrb1: {
    top: -SCREEN_HEIGHT * 0.2,
    right: -SCREEN_WIDTH * 0.3,
    width: SCREEN_WIDTH * 0.8,
    height: SCREEN_WIDTH * 0.8,
  },
  glowOrb2: {
    bottom: -SCREEN_HEIGHT * 0.1,
    left: -SCREEN_WIDTH * 0.3,
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
  },
  vignette: {
    pointerEvents: 'none',
  },
  candlelight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
  },
});

export default GlowBackground;
