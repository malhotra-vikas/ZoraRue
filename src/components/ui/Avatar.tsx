/**
 * Avatar Component
 * For reader profiles and user avatars
 */

import React from 'react';
import {
  View,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { borderRadius, dimensions } from '@/theme/spacing';
import { shadows, glows } from '@/theme/shadows';

type AvatarSize = 'small' | 'medium' | 'large' | 'xlarge';

interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: AvatarSize;
  showStatus?: boolean;
  status?: 'online' | 'offline' | 'speaking';
  style?: ViewStyle;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = 'medium',
  showStatus = false,
  status = 'offline',
  style,
}) => {
  const pulseScale = useSharedValue(1);

  React.useEffect(() => {
    if (status === 'speaking') {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 500, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 500, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = withTiming(1, { duration: 200 });
    }
  }, [status]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const sizeValue = getSizeValue(size);
  const initials = name ? getInitials(name) : '';

  return (
    <View style={[styles.container, { width: sizeValue, height: sizeValue }, style]}>
      {/* Glow ring for speaking status */}
      {status === 'speaking' && (
        <Animated.View style={[styles.speakingRing, { width: sizeValue + 8, height: sizeValue + 8 }, pulseStyle]}>
          <LinearGradient
            colors={[colors.gold[400], colors.amber[500], colors.gold[400]]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </Animated.View>
      )}

      <View style={[styles.avatarContainer, { width: sizeValue, height: sizeValue }]}>
        {source ? (
          <Image source={source} style={styles.image} />
        ) : (
          <LinearGradient
            colors={[colors.mystical.purple, colors.mystical.purpleLight]}
            style={styles.placeholder}
          >
            <Text
              variant={size === 'small' ? 'labelSmall' : size === 'xlarge' ? 'headingLarge' : 'labelLarge'}
              color="primary"
            >
              {initials}
            </Text>
          </LinearGradient>
        )}
      </View>

      {/* Status indicator */}
      {showStatus && (
        <View style={[styles.statusIndicator, getStatusStyle(status, size)]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(status) }]} />
        </View>
      )}
    </View>
  );
};

const getSizeValue = (size: AvatarSize): number => {
  switch (size) {
    case 'small':
      return dimensions.avatarSmall;
    case 'large':
      return dimensions.avatarLarge;
    case 'xlarge':
      return dimensions.avatarXLarge;
    default:
      return dimensions.avatarMedium;
  }
};

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const getStatusColor = (status: AvatarProps['status']): string => {
  switch (status) {
    case 'online':
      return colors.semantic.success;
    case 'speaking':
      return colors.gold[400];
    default:
      return colors.charcoal[500];
  }
};

const getStatusStyle = (status: AvatarProps['status'], size: AvatarSize) => {
  const dotSize = size === 'small' ? 8 : size === 'xlarge' ? 16 : 12;
  return {
    width: dotSize,
    height: dotSize,
    right: size === 'small' ? 0 : 2,
    bottom: size === 'small' ? 0 : 2,
  };
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  speakingRing: {
    position: 'absolute',
    borderRadius: 9999,
    opacity: 0.5,
  },
  avatarContainer: {
    borderRadius: 9999,
    overflow: 'hidden',
    ...shadows.md,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusIndicator: {
    position: 'absolute',
    borderRadius: 9999,
    backgroundColor: colors.background.primary,
    padding: 2,
    ...shadows.sm,
  },
  statusDot: {
    flex: 1,
    borderRadius: 9999,
  },
});

export default Avatar;
