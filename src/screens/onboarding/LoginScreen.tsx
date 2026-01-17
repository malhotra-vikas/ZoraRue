/**
 * Login Screen
 */

import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import {
  Text,
  Button,
  Input,
  Screen,
  Header,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { OnboardingStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { setUser, setAuthenticated, completeOnboarding } = useAppStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please enter your email and password');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Set user state
    setUser({
      id: '1',
      email,
      createdAt: new Date().toISOString(),
    });
    setAuthenticated(true);
    completeOnboarding();

    setIsLoading(false);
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
            Welcome Back
          </Text>
          <Text variant="bodyMedium" color="secondary" style={styles.subtitle}>
            Sign in to continue your journey
          </Text>
        </View>

        <View style={styles.formSection}>
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />

          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            containerStyle={styles.passwordInput}
          />

          {error && (
            <Text variant="caption" color={colors.semantic.error} style={styles.error}>
              {error}
            </Text>
          )}

          <Pressable style={styles.forgotPassword}>
            <Text variant="labelMedium" color="accent">
              Forgot password?
            </Text>
          </Pressable>
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="Sign In"
            onPress={handleLogin}
            variant="primary"
            size="large"
            fullWidth
            loading={isLoading}
          />

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text variant="caption" color="tertiary" style={styles.dividerText}>
              or continue with
            </Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialButtons}>
            <Button
              title="Apple"
              onPress={() => {}}
              variant="secondary"
              icon={<Text>🍎</Text>}
              style={styles.socialButton}
            />
            <Button
              title="Google"
              onPress={() => {}}
              variant="secondary"
              icon={<Text>G</Text>}
              style={styles.socialButton}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" color="secondary">
            Don't have an account?
          </Text>
          <Button
            title="Sign Up"
            onPress={() => navigation.navigate('Signup')}
            variant="ghost"
            size="small"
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
  },
  headerSection: {
    marginBottom: spacing['3xl'],
  },
  subtitle: {
    marginTop: spacing.sm,
  },
  formSection: {
    gap: spacing.lg,
  },
  passwordInput: {
    marginTop: spacing.sm,
  },
  error: {
    marginTop: spacing.sm,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    paddingVertical: spacing.sm,
  },
  buttonSection: {
    marginTop: spacing['3xl'],
    gap: spacing.xl,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.ui.border,
  },
  dividerText: {
    paddingHorizontal: spacing.lg,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  socialButton: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing['3xl'],
    gap: spacing.sm,
  },
});

export default LoginScreen;
