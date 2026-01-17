/**
 * Paywall Screen
 * Premium subscription offer - appears after emotional engagement
 */

import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Button,
  Card,
  GlowBackground,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { glows } from '@/theme/shadows';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  savings?: string;
  features: string[];
  popular?: boolean;
}

const plans: PricingPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '$9.99',
    period: 'per month',
    features: [
      'Unlimited conversations',
      'Daily card readings',
      'All readers access',
      'Voice conversations',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '$59.99',
    period: 'per year',
    savings: 'Save 50%',
    features: [
      'Everything in Monthly',
      'Priority support',
      'Exclusive readings',
      'Early access to new features',
    ],
    popular: true,
  },
];

export const PaywallScreen: React.FC = () => {
  const navigation = useNavigation();
  const { setSubscription } = useAppStore();
  const [selectedPlan, setSelectedPlan] = useState<string>('yearly');
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectPlan = async (planId: string) => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedPlan(planId);
  };

  const handleSubscribe = async () => {
    setIsLoading(true);
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Simulate purchase
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubscription({
      isActive: true,
      plan: 'premium',
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    });

    setIsLoading(false);
    navigation.goBack();
  };

  const handleRestore = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Simulate restore
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <GlowBackground variant="mystical" animated>
        {/* Close Button */}
        <Pressable onPress={handleClose} style={styles.closeButton}>
          <Text variant="headingMedium" color="secondary">✕</Text>
        </Pressable>

        {/* Header */}
        <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
          <View style={styles.iconContainer}>
            <Text variant="displayLarge" style={styles.icon}>✧</Text>
          </View>
          <Text variant="displaySmall" color="primary" align="center">
            Unlock Your Journey
          </Text>
          <Text variant="bodyLarge" color="secondary" align="center" style={styles.subtitle}>
            Go deeper with unlimited access to Zora Rue's guidance
          </Text>
        </Animated.View>

        {/* Plans */}
        <Animated.View entering={SlideInUp.delay(200).duration(500)} style={styles.plansSection}>
          {plans.map((plan) => (
            <Pressable
              key={plan.id}
              onPress={() => handleSelectPlan(plan.id)}
              style={styles.planWrapper}
            >
              <View
                style={[
                  styles.planCard,
                  selectedPlan === plan.id && styles.planCardSelected,
                ]}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text variant="labelSmall" color={colors.text.inverse}>
                      Most Popular
                    </Text>
                  </View>
                )}

                <View style={styles.planHeader}>
                  <View style={styles.planTitleRow}>
                    <Text variant="headingSmall" color="primary">
                      {plan.name}
                    </Text>
                    {plan.savings && (
                      <View style={styles.savingsBadge}>
                        <Text variant="labelSmall" color={colors.gold[400]}>
                          {plan.savings}
                        </Text>
                      </View>
                    )}
                  </View>
                  <View style={styles.priceRow}>
                    <Text variant="displaySmall" color="accent">
                      {plan.price}
                    </Text>
                    <Text variant="bodySmall" color="tertiary" style={styles.period}>
                      {plan.period}
                    </Text>
                  </View>
                </View>

                <View style={styles.features}>
                  {plan.features.map((feature, index) => (
                    <View key={index} style={styles.featureRow}>
                      <Text variant="bodySmall" color={colors.gold[400]}>✓</Text>
                      <Text variant="bodySmall" color="secondary" style={styles.featureText}>
                        {feature}
                      </Text>
                    </View>
                  ))}
                </View>

                {selectedPlan === plan.id && (
                  <View style={styles.selectedIndicator}>
                    <Text variant="bodyMedium" color={colors.gold[400]}>●</Text>
                  </View>
                )}
              </View>
            </Pressable>
          ))}
        </Animated.View>

        {/* CTA */}
        <Animated.View entering={SlideInUp.delay(400).duration(500)} style={styles.ctaSection}>
          <Button
            title="Start Free Trial"
            onPress={handleSubscribe}
            variant="premium"
            size="large"
            fullWidth
            loading={isLoading}
          />
          <Text variant="caption" color="tertiary" align="center" style={styles.trialNote}>
            7-day free trial, then {selectedPlan === 'yearly' ? '$59.99/year' : '$9.99/month'}
          </Text>

          <Pressable onPress={handleRestore} style={styles.restoreButton}>
            <Text variant="labelMedium" color="accent">
              Restore Purchase
            </Text>
          </Pressable>
        </Animated.View>

        {/* Terms */}
        <Text variant="caption" color="tertiary" align="center" style={styles.terms}>
          Cancel anytime. By subscribing, you agree to our Terms of Service.
        </Text>
      </GlowBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent.white10,
    borderRadius: 20,
    zIndex: 10,
  },
  header: {
    alignItems: 'center',
    paddingTop: SCREEN_HEIGHT * 0.12,
    paddingHorizontal: spacing['2xl'],
  },
  iconContainer: {
    width: 80,
    height: 80,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.transparent.gold10,
    borderRadius: 40,
    marginBottom: spacing.xl,
    ...glows.gold,
  },
  icon: {
    color: colors.gold[400],
  },
  subtitle: {
    marginTop: spacing.md,
    lineHeight: 24,
  },
  plansSection: {
    paddingHorizontal: spacing['2xl'],
    marginTop: spacing['3xl'],
    gap: spacing.lg,
  },
  planWrapper: {
    width: '100%',
  },
  planCard: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.card,
    padding: spacing.xl,
    borderWidth: 2,
    borderColor: colors.ui.border,
    position: 'relative',
  },
  planCardSelected: {
    borderColor: colors.gold[400],
    backgroundColor: colors.transparent.gold10,
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    left: spacing.xl,
    backgroundColor: colors.gold[500],
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.chip,
  },
  planHeader: {
    marginBottom: spacing.lg,
  },
  planTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  savingsBadge: {
    backgroundColor: colors.transparent.gold20,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.chip,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.xs,
  },
  period: {
    marginLeft: spacing.xs,
  },
  features: {
    gap: spacing.sm,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    marginLeft: spacing.sm,
  },
  selectedIndicator: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
  },
  ctaSection: {
    paddingHorizontal: spacing['2xl'],
    marginTop: spacing['3xl'],
    alignItems: 'center',
  },
  trialNote: {
    marginTop: spacing.md,
  },
  restoreButton: {
    marginTop: spacing.xl,
    padding: spacing.md,
  },
  terms: {
    position: 'absolute',
    bottom: spacing['3xl'],
    left: spacing['2xl'],
    right: spacing['2xl'],
  },
});

export default PaywallScreen;
