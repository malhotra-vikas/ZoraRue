/**
 * Welcome Screen
 * First screen users see - establishes emotional tone
 */

import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  FadeIn,
} from 'react-native-reanimated';

import {
  Text,
  Button,
  Screen,
  GlowBackground,
  Candlelight,
} from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { OnboardingStackParamList } from '@/navigation/types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Welcome'>;

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  const titleOpacity = useSharedValue(0);
  const subtitleOpacity = useSharedValue(0);
  const buttonsOpacity = useSharedValue(0);

  useEffect(() => {
    // Animate elements in sequence
    logoOpacity.value = withDelay(300, withTiming(1, { duration: 800 }));
    logoScale.value = withDelay(300, withTiming(1, { duration: 800, easing: Easing.out(Easing.back(1.5)) }));
    titleOpacity.value = withDelay(800, withTiming(1, { duration: 600 }));
    subtitleOpacity.value = withDelay(1200, withTiming(1, { duration: 600 }));
    buttonsOpacity.value = withDelay(1600, withTiming(1, { duration: 600 }));
  }, []);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
  }));

  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const buttonsStyle = useAnimatedStyle(() => ({
    opacity: buttonsOpacity.value,
  }));

  return (
    <GlowBackground variant="candlelight" animated>
      <Candlelight intensity="medium" />
      <View style={styles.container}>
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <Animated.View style={[styles.logoContainer, logoStyle]}>
            <View style={styles.logoSymbol}>
              <Text variant="displayLarge" color={colors.gold[400]}>
                ✧
              </Text>
            </View>
            <View style={styles.logoGlow} />
          </Animated.View>

          <Animated.View style={titleStyle}>
            <Text variant="displayMedium" color="primary" align="center">
              Zora Rue
            </Text>
          </Animated.View>

          <Animated.View style={[styles.subtitleContainer, subtitleStyle]}>
            <Text variant="mystical" color="secondary" align="center">
              Your voice-first tarot companion
            </Text>
            <Text
              variant="bodyMedium"
              color="tertiary"
              align="center"
              style={styles.tagline}
            >
              Quiet guidance for life's quiet moments
            </Text>
          </Animated.View>
        </View>

        {/* Buttons Section */}
        <Animated.View style={[styles.buttonSection, buttonsStyle]}>
          <Button
            title="Begin Your Journey"
            onPress={() => navigation.navigate('Signup')}
            variant="premium"
            size="large"
            fullWidth
          />

          <View style={styles.loginRow}>
            <Text variant="bodyMedium" color="secondary">
              Already have an account?
            </Text>
            <Button
              title="Sign In"
              onPress={() => navigation.navigate('Login')}
              variant="ghost"
              size="small"
            />
          </View>
        </Animated.View>

        {/* Footer */}
        <Text variant="caption" color="tertiary" align="center" style={styles.footer}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing['2xl'],
    paddingTop: SCREEN_HEIGHT * 0.15,
    paddingBottom: spacing['3xl'],
  },
  logoSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: spacing['3xl'],
  },
  logoSymbol: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 50,
    backgroundColor: colors.transparent.gold10,
    borderWidth: 1,
    borderColor: colors.gold[600],
  },
  logoGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.transparent.amber10,
  },
  subtitleContainer: {
    marginTop: spacing.lg,
  },
  tagline: {
    marginTop: spacing.sm,
  },
  buttonSection: {
    gap: spacing.lg,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  footer: {
    marginTop: spacing['2xl'],
  },
});

export default WelcomeScreen;
