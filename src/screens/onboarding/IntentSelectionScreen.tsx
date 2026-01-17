/**
 * Intent Selection Screen
 * Users select what they're looking for (guidance, clarity, ritual)
 */

import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeIn,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Button,
  Screen,
  Header,
  Card,
} from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { OnboardingStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'IntentSelection'>;

interface IntentOption {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const intentOptions: IntentOption[] = [
  {
    id: 'guidance',
    title: 'Life Guidance',
    description: 'Navigate career, relationships, and major life decisions',
    icon: '✧',
  },
  {
    id: 'clarity',
    title: 'Emotional Clarity',
    description: 'Process feelings and find peace in uncertain times',
    icon: '☽',
  },
  {
    id: 'ritual',
    title: 'Daily Ritual',
    description: 'Build a mindful morning or evening practice',
    icon: '◇',
  },
  {
    id: 'curious',
    title: 'Just Curious',
    description: 'Explore tarot and discover what resonates with you',
    icon: '✦',
  },
];

const IntentCard: React.FC<{
  option: IntentOption;
  isSelected: boolean;
  onPress: () => void;
  index: number;
}> = ({ option, isSelected, onPress, index }) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, { damping: 15 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <Animated.View entering={FadeIn.delay(index * 100).duration(400)}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View
          style={[
            styles.intentCard,
            isSelected && styles.intentCardSelected,
            animatedStyle,
          ]}
        >
          <View style={styles.intentIcon}>
            <Text variant="headingLarge" color={isSelected ? colors.gold[400] : 'secondary'}>
              {option.icon}
            </Text>
          </View>
          <View style={styles.intentContent}>
            <Text variant="headingSmall" color={isSelected ? 'primary' : 'secondary'}>
              {option.title}
            </Text>
            <Text variant="bodySmall" color="tertiary" style={styles.intentDescription}>
              {option.description}
            </Text>
          </View>
          {isSelected && (
            <View style={styles.checkmark}>
              <Text variant="bodyMedium" color={colors.gold[400]}>✓</Text>
            </View>
          )}
        </Animated.View>
      </Pressable>
    </Animated.View>
  );
};

export const IntentSelectionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [selectedIntent, setSelectedIntent] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedIntent) {
      navigation.navigate('Education');
    }
  };

  return (
    <Screen scroll glow glowVariant="subtle">
      <Header
        leftAction={{
          icon: '←',
          onPress: () => navigation.goBack(),
        }}
        transparent
      />

      <View style={styles.container}>
        <View style={styles.headerSection}>
          <Text variant="displaySmall" color="primary">
            What brings you here?
          </Text>
          <Text variant="bodyMedium" color="secondary" style={styles.subtitle}>
            Help Zora understand how to best guide you
          </Text>
        </View>

        <View style={styles.optionsSection}>
          {intentOptions.map((option, index) => (
            <IntentCard
              key={option.id}
              option={option}
              isSelected={selectedIntent === option.id}
              onPress={() => setSelectedIntent(option.id)}
              index={index}
            />
          ))}
        </View>

        <View style={styles.footer}>
          <Button
            title="Continue"
            onPress={handleContinue}
            variant="primary"
            size="large"
            fullWidth
            disabled={!selectedIntent}
          />
          <Button
            title="Skip for now"
            onPress={() => navigation.navigate('Education')}
            variant="ghost"
            size="medium"
          />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing['2xl'],
    paddingTop: spacing['2xl'],
    paddingBottom: spacing['3xl'],
  },
  headerSection: {
    marginBottom: spacing['2xl'],
  },
  subtitle: {
    marginTop: spacing.sm,
  },
  optionsSection: {
    gap: spacing.md,
  },
  intentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  intentCardSelected: {
    borderColor: colors.gold[400],
    backgroundColor: colors.transparent.gold10,
  },
  intentIcon: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.tertiary,
    borderRadius: 24,
    marginRight: spacing.lg,
  },
  intentContent: {
    flex: 1,
  },
  intentDescription: {
    marginTop: spacing.xs,
  },
  checkmark: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    marginTop: spacing['3xl'],
    gap: spacing.md,
    alignItems: 'center',
  },
});

export default IntentSelectionScreen;
