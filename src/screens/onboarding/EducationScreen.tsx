/**
 * Education Screen
 * Brief tutorial on how Zora Rue works
 */

import React, { useState, useRef } from 'react';
import { View, StyleSheet, Dimensions, FlatList, ViewToken } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CommonActions } from '@react-navigation/native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
  FadeIn,
} from 'react-native-reanimated';

import {
  Text,
  Button,
  Screen,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { OnboardingStackParamList, RootStackParamList } from '@/navigation/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Education'>;

interface EducationSlide {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const slides: EducationSlide[] = [
  {
    id: 'daily',
    title: 'Your Daily Card',
    description: 'Each day, Zora draws a card just for you. A moment of reflection to start or end your day with intention.',
    icon: '✧',
  },
  {
    id: 'voice',
    title: 'Speak Your Heart',
    description: 'Share what\'s on your mind through voice. Zora listens and responds with personalized guidance.',
    icon: '🎤',
  },
  {
    id: 'memory',
    title: 'She Remembers',
    description: 'Your journey matters. Zora remembers your readings and grows with you over time.',
    icon: '☽',
  },
  {
    id: 'private',
    title: 'Completely Private',
    description: 'Your conversations stay between you and Zora. Your privacy is sacred.',
    icon: '🔒',
  },
];

export const EducationScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { completeOnboarding } = useAppStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const isLastSlide = currentIndex === slides.length - 1;

  const handleNext = () => {
    if (isLastSlide) {
      completeOnboarding();
      navigation.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: 'Main' as keyof RootStackParamList }],
        })
      );
    } else {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Main' as keyof RootStackParamList }],
      })
    );
  };

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentIndex(viewableItems[0].index);
      }
    }
  ).current;

  const renderSlide = ({ item, index }: { item: EducationSlide; index: number }) => (
    <View style={styles.slide}>
      <Animated.View
        entering={FadeIn.delay(200).duration(600)}
        style={styles.iconContainer}
      >
        <Text variant="displayLarge" style={styles.icon}>
          {item.icon}
        </Text>
      </Animated.View>

      <Text variant="headingLarge" color="primary" align="center" style={styles.title}>
        {item.title}
      </Text>

      <Text variant="bodyLarge" color="secondary" align="center" style={styles.description}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <Screen glow glowVariant="mystical">
      <View style={styles.container}>
        {/* Skip Button */}
        <View style={styles.header}>
          <Button
            title="Skip"
            onPress={handleSkip}
            variant="ghost"
            size="small"
          />
        </View>

        {/* Slides */}
        <FlatList
          ref={flatListRef}
          data={slides}
          renderItem={renderSlide}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        />

        {/* Pagination */}
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.paginationDot,
                index === currentIndex && styles.paginationDotActive,
              ]}
            />
          ))}
        </View>

        {/* Continue Button */}
        <View style={styles.footer}>
          <Button
            title={isLastSlide ? 'Begin' : 'Continue'}
            onPress={handleNext}
            variant={isLastSlide ? 'premium' : 'primary'}
            size="large"
            fullWidth
          />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: spacing['3xl'],
    paddingBottom: spacing['3xl'],
  },
  header: {
    alignItems: 'flex-end',
    paddingHorizontal: spacing['2xl'],
    marginBottom: spacing.lg,
  },
  slide: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing['3xl'],
  },
  iconContainer: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent.gold10,
    borderRadius: 60,
    marginBottom: spacing['3xl'],
  },
  icon: {
    fontSize: 48,
  },
  title: {
    marginBottom: spacing.lg,
  },
  description: {
    lineHeight: 26,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing['2xl'],
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.charcoal[600],
  },
  paginationDotActive: {
    width: 24,
    backgroundColor: colors.gold[400],
  },
  footer: {
    paddingHorizontal: spacing['2xl'],
  },
});

export default EducationScreen;
