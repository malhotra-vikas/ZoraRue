/**
 * TypingIndicator Component
 * Shows when Zora is "thinking" or "typing"
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
  Easing,
} from 'react-native-reanimated';

import { colors } from '@/theme/colors';
import { animations } from '@/theme';

interface TypingIndicatorProps {
  isVisible?: boolean;
  color?: string;
  style?: ViewStyle;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  isVisible = true,
  color = colors.gold[400],
  style,
}) => {
  if (!isVisible) return null;

  return (
    <View style={[styles.container, style]}>
      <Dot index={0} color={color} />
      <Dot index={1} color={color} />
      <Dot index={2} color={color} />
    </View>
  );
};

interface DotProps {
  index: number;
  color: string;
}

const Dot: React.FC<DotProps> = ({ index, color }) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    const delay = index * 150;

    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-4, {
            duration: animations.typingIndicator / 2,
            easing: Easing.out(Easing.ease),
          }),
          withTiming(0, {
            duration: animations.typingIndicator / 2,
            easing: Easing.in(Easing.ease),
          })
        ),
        -1,
        false
      )
    );

    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, {
            duration: animations.typingIndicator / 2,
            easing: Easing.out(Easing.ease),
          }),
          withTiming(0.4, {
            duration: animations.typingIndicator / 2,
            easing: Easing.in(Easing.ease),
          })
        ),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: color },
        animatedStyle,
      ]}
    />
  );
};

// Reader Speaking Indicator
interface SpeakingIndicatorProps {
  name?: string;
  style?: ViewStyle;
}

export const SpeakingIndicator: React.FC<SpeakingIndicatorProps> = ({
  name = 'Zora',
  style,
}) => {
  return (
    <View style={[styles.speakingContainer, style]}>
      <View style={styles.speakingDots}>
        <Dot index={0} color={colors.gold[400]} />
        <Dot index={1} color={colors.gold[400]} />
        <Dot index={2} color={colors.gold[400]} />
      </View>
    </View>
  );
};

// Shimmer Loading Effect
interface ShimmerProps {
  width: number | string;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const Shimmer: React.FC<ShimmerProps> = ({
  width,
  height,
  borderRadius = 8,
  style,
}) => {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.6, {
          duration: animations.shimmer / 2,
          easing: Easing.inOut(Easing.ease),
        }),
        withTiming(0.3, {
          duration: animations.shimmer / 2,
          easing: Easing.inOut(Easing.ease),
        })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.shimmer,
        { width, height, borderRadius },
        animatedStyle,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  speakingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  speakingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  shimmer: {
    backgroundColor: colors.charcoal[700],
  },
});

export default TypingIndicator;
