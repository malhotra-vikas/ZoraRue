/**
 * VoiceWaveform Component
 * Animated voice visualization for voice conversations
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';

import { colors } from '@/theme/colors';
import { dimensions } from '@/theme/spacing';

interface VoiceWaveformProps {
  isActive?: boolean;
  isSpeaking?: boolean;
  barCount?: number;
  color?: string;
  height?: number;
  style?: ViewStyle;
}

export const VoiceWaveform: React.FC<VoiceWaveformProps> = ({
  isActive = false,
  isSpeaking = false,
  barCount = 5,
  color = colors.gold[400],
  height = dimensions.voiceWaveHeight,
  style,
}) => {
  const bars = Array.from({ length: barCount }, (_, i) => i);

  return (
    <View style={[styles.container, { height }, style]}>
      {bars.map((index) => (
        <WaveBar
          key={index}
          index={index}
          isActive={isActive}
          isSpeaking={isSpeaking}
          color={color}
          maxHeight={height}
        />
      ))}
    </View>
  );
};

interface WaveBarProps {
  index: number;
  isActive: boolean;
  isSpeaking: boolean;
  color: string;
  maxHeight: number;
}

const WaveBar: React.FC<WaveBarProps> = ({
  index,
  isActive,
  isSpeaking,
  color,
  maxHeight,
}) => {
  const heightValue = useSharedValue(8);

  useEffect(() => {
    if (isActive && isSpeaking) {
      // Animate with random heights when speaking
      const minHeight = 8;
      const delay = index * 50;
      const duration = 150 + Math.random() * 100;

      heightValue.value = withDelay(
        delay,
        withRepeat(
          withTiming(minHeight + Math.random() * (maxHeight - minHeight), {
            duration,
            easing: Easing.inOut(Easing.ease),
          }),
          -1,
          true
        )
      );
    } else if (isActive) {
      // Subtle idle animation when listening
      const delay = index * 100;
      heightValue.value = withDelay(
        delay,
        withRepeat(
          withTiming(12 + Math.random() * 8, {
            duration: 600,
            easing: Easing.inOut(Easing.ease),
          }),
          -1,
          true
        )
      );
    } else {
      // Reset to minimum when inactive
      heightValue.value = withTiming(8, { duration: 200 });
    }
  }, [isActive, isSpeaking]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: heightValue.value,
  }));

  return (
    <Animated.View
      style={[
        styles.bar,
        { backgroundColor: color },
        animatedStyle,
      ]}
    />
  );
};

// Circular voice indicator for recording
interface VoicePulseProps {
  isActive?: boolean;
  size?: number;
  color?: string;
  style?: ViewStyle;
}

export const VoicePulse: React.FC<VoicePulseProps> = ({
  isActive = false,
  size = 80,
  color = colors.gold[400],
  style,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    if (isActive) {
      scale.value = withRepeat(
        withTiming(1.3, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
      opacity.value = withRepeat(
        withTiming(0.2, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      scale.value = withTiming(1, { duration: 200 });
      opacity.value = withTiming(0.5, { duration: 200 });
    }
  }, [isActive]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={[styles.pulseContainer, { width: size, height: size }, style]}>
      <Animated.View
        style={[
          styles.pulseRing,
          { backgroundColor: color, width: size, height: size },
          pulseStyle,
        ]}
      />
      <View
        style={[
          styles.pulseCenter,
          { backgroundColor: color, width: size * 0.6, height: size * 0.6 },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  bar: {
    width: 4,
    borderRadius: 2,
    minHeight: 8,
  },
  pulseContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    borderRadius: 9999,
  },
  pulseCenter: {
    borderRadius: 9999,
  },
});

export default VoiceWaveform;
