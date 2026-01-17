/**
 * Power-Up Screen
 * Contextual in-app purchase for specific features
 */

import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Button,
  Card,
  Modal,
} from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';

interface PowerUp {
  id: string;
  name: string;
  description: string;
  price: string;
  icon: string;
  features: string[];
}

const powerUps: Record<string, PowerUp> = {
  'extra-reading': {
    id: 'extra-reading',
    name: 'Extra Reading',
    description: 'Get an additional in-depth reading today',
    price: '$1.99',
    icon: '✧',
    features: [
      'One additional 3-card reading',
      'Extended interpretation',
      'Save to your history',
    ],
  },
  'extended-voice': {
    id: 'extended-voice',
    name: 'Extended Voice Session',
    description: 'Continue your voice conversation for longer',
    price: '$2.99',
    icon: '🎤',
    features: [
      '30 minutes of voice conversation',
      'Deeper exploration',
      'Personalized follow-up questions',
    ],
  },
  'premium-reader': {
    id: 'premium-reader',
    name: 'Premium Reader Access',
    description: 'Unlock a single session with a premium reader',
    price: '$4.99',
    icon: '◇',
    features: [
      'One session with any premium reader',
      'Specialized guidance',
      'Enhanced card interpretations',
    ],
  },
};

export const PowerUpScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();
  const [isLoading, setIsLoading] = useState(false);

  const powerUpType = route.params?.type || 'extra-reading';
  const powerUp = powerUps[powerUpType] || powerUps['extra-reading'];

  const handlePurchase = async () => {
    setIsLoading(true);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Simulate purchase
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    navigation.goBack();
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={handleClose} />

      <Animated.View entering={SlideInUp.duration(400)} style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={handleClose} style={styles.closeButton}>
            <Text variant="headingMedium" color="secondary">✕</Text>
          </Pressable>
        </View>

        {/* Icon */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.iconContainer}>
          <Text variant="displayLarge" style={styles.icon}>
            {powerUp.icon}
          </Text>
        </Animated.View>

        {/* Title & Description */}
        <Text variant="headingLarge" color="primary" align="center">
          {powerUp.name}
        </Text>
        <Text variant="bodyMedium" color="secondary" align="center" style={styles.description}>
          {powerUp.description}
        </Text>

        {/* Price */}
        <View style={styles.priceContainer}>
          <Text variant="displaySmall" color="accent">
            {powerUp.price}
          </Text>
          <Text variant="bodySmall" color="tertiary">
            one-time purchase
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {powerUp.features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Text variant="bodyMedium" color={colors.gold[400]}>✓</Text>
              <Text variant="bodyMedium" color="secondary" style={styles.featureText}>
                {feature}
              </Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <Button
            title={`Purchase for ${powerUp.price}`}
            onPress={handlePurchase}
            variant="premium"
            size="large"
            fullWidth
            loading={isLoading}
          />
          <Button
            title="Maybe Later"
            onPress={handleClose}
            variant="ghost"
            size="medium"
          />
        </View>

        <Text variant="caption" color="tertiary" align="center" style={styles.terms}>
          This purchase is non-refundable and expires after use.
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'transparent',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.ui.overlay,
  },
  content: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius.modal,
    borderTopRightRadius: borderRadius.modal,
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['4xl'],
  },
  header: {
    alignItems: 'flex-end',
    paddingTop: spacing.lg,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    alignSelf: 'center',
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent.gold10,
    borderRadius: 40,
    marginBottom: spacing.xl,
  },
  icon: {
    color: colors.gold[400],
  },
  description: {
    marginTop: spacing.md,
    marginBottom: spacing.xl,
    lineHeight: 22,
  },
  priceContainer: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  features: {
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.card,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    marginLeft: spacing.md,
  },
  ctaSection: {
    gap: spacing.md,
    alignItems: 'center',
  },
  terms: {
    marginTop: spacing.lg,
  },
});

export default PowerUpScreen;
