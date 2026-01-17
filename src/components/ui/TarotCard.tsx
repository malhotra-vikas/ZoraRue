/**
 * TarotCard Component
 * Animated 3D tarot card with flip effect
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, Image, ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  interpolate,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { borderRadius, dimensions } from '@/theme/spacing';
import { shadows, glows } from '@/theme/shadows';
import { animations } from '@/theme';

interface TarotCardProps {
  name?: string;
  meaning?: string;
  image?: ImageSourcePropType;
  isRevealed?: boolean;
  isReversed?: boolean;
  size?: 'small' | 'medium' | 'large';
  onPress?: () => void;
  onFlipComplete?: () => void;
  glowing?: boolean;
  floating?: boolean;
}

export const TarotCard: React.FC<TarotCardProps> = ({
  name,
  meaning,
  image,
  isRevealed = false,
  isReversed = false,
  size = 'medium',
  onPress,
  onFlipComplete,
  glowing = false,
  floating = false,
}) => {
  const flipProgress = useSharedValue(isRevealed ? 1 : 0);
  const scale = useSharedValue(1);
  const floatY = useSharedValue(0);
  const glowOpacity = useSharedValue(glowing ? 1 : 0);

  const { width, height } = getCardDimensions(size);

  useEffect(() => {
    if (floating) {
      floatY.value = withSequence(
        withTiming(-8, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      );
      const interval = setInterval(() => {
        floatY.value = withSequence(
          withTiming(-8, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
          withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
        );
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [floating]);

  useEffect(() => {
    glowOpacity.value = withTiming(glowing ? 1 : 0, { duration: 500 });
  }, [glowing]);

  const flip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    flipProgress.value = withTiming(
      flipProgress.value === 0 ? 1 : 0,
      { duration: animations.cardFlip, easing: Easing.inOut(Easing.ease) },
      (finished) => {
        if (finished && onFlipComplete) {
          runOnJS(onFlipComplete)();
        }
      }
    );
  };

  const tapGesture = Gesture.Tap()
    .onStart(() => {
      scale.value = withSpring(0.95, { damping: 15 });
    })
    .onEnd(() => {
      scale.value = withSpring(1, { damping: 15 });
      if (onPress) {
        runOnJS(onPress)();
      } else {
        runOnJS(flip)();
      }
    });

  const containerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: floatY.value },
      { scale: scale.value },
    ],
  }));

  const frontStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [180, 360]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
        { rotateZ: isReversed ? '180deg' : '0deg' },
      ],
      opacity: flipProgress.value,
      backfaceVisibility: 'hidden' as const,
    };
  });

  const backStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(flipProgress.value, [0, 1], [0, 180]);
    return {
      transform: [
        { perspective: 1000 },
        { rotateY: `${rotateY}deg` },
      ],
      opacity: interpolate(flipProgress.value, [0, 0.5, 1], [1, 1, 0]),
      backfaceVisibility: 'hidden' as const,
    };
  });

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View style={[styles.container, { width, height }, containerStyle]}>
        {/* Glow effect */}
        <Animated.View style={[styles.glow, glowStyle, { width: width + 20, height: height + 20 }]}>
          <LinearGradient
            colors={['transparent', colors.gold[300], 'transparent']}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        </Animated.View>

        {/* Card Back */}
        <Animated.View style={[styles.card, styles.back, backStyle, { width, height }]}>
          <LinearGradient
            colors={[colors.charcoal[600], colors.charcoal[800], colors.charcoal[600]]}
            style={styles.cardInner}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.backPattern}>
              <View style={styles.backBorder}>
                <View style={styles.backInnerBorder}>
                  <Text variant="displaySmall" color={colors.gold[400]} align="center">
                    ✧
                  </Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Card Front */}
        <Animated.View style={[styles.card, styles.front, frontStyle, { width, height }]}>
          <LinearGradient
            colors={[colors.background.tertiary, colors.background.secondary]}
            style={styles.cardInner}
          >
            {image ? (
              <Image source={image} style={styles.cardImage} resizeMode="cover" />
            ) : (
              <View style={styles.placeholder}>
                <Text variant="mystical" color="accent" align="center">
                  {name || 'The Card'}
                </Text>
              </View>
            )}
            {name && (
              <View style={styles.nameContainer}>
                <Text variant="labelMedium" color="accent" align="center">
                  {isReversed ? `${name} (Reversed)` : name}
                </Text>
              </View>
            )}
          </LinearGradient>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
};

const getCardDimensions = (size: TarotCardProps['size']) => {
  switch (size) {
    case 'small':
      return {
        width: dimensions.tarotCardWidthSmall,
        height: dimensions.tarotCardHeightSmall,
      };
    case 'large':
      return {
        width: dimensions.tarotCardWidth * 1.2,
        height: dimensions.tarotCardHeight * 1.2,
      };
    default:
      return {
        width: dimensions.tarotCardWidth,
        height: dimensions.tarotCardHeight,
      };
  }
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    borderRadius: borderRadius.tarotCard + 10,
  },
  card: {
    position: 'absolute',
    borderRadius: borderRadius.tarotCard,
    overflow: 'hidden',
    ...shadows.tarotCard,
  },
  cardInner: {
    flex: 1,
    borderRadius: borderRadius.tarotCard,
    overflow: 'hidden',
  },
  front: {
  },
  back: {
  },
  backPattern: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  backBorder: {
    flex: 1,
    width: '100%',
    borderWidth: 2,
    borderColor: colors.gold[600],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  backInnerBorder: {
    flex: 1,
    width: '100%',
    borderWidth: 1,
    borderColor: colors.gold[700],
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardImage: {
    flex: 1,
    width: '100%',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  nameContainer: {
    padding: 12,
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
});

export default TarotCard;
