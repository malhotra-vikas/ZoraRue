/**
 * Signup Screen
 */

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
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

type NavigationProp = NativeStackNavigationProp<OnboardingStackParamList, 'Signup'>;

export const SignupScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { setUser, setAuthenticated } = useAppStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!email || !password) {
      setError('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate signup
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Set user state
    setUser({
      id: '1',
      name,
      email,
      createdAt: new Date().toISOString(),
    });
    setAuthenticated(true);

    setIsLoading(false);

    // Navigate to intent selection
    navigation.navigate('IntentSelection');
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
            Create Account
          </Text>
          <Text variant="bodyMedium" color="secondary" style={styles.subtitle}>
            Start your journey with Zora Rue
          </Text>
        </View>

        <View style={styles.formSection}>
          <Input
            label="Name (optional)"
            value={name}
            onChangeText={setName}
            placeholder="What should Zora call you?"
            autoCapitalize="words"
          />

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
            placeholder="Create a password"
            secureTextEntry
            hint="At least 8 characters"
          />

          {error && (
            <Text variant="caption" color={colors.semantic.error} style={styles.error}>
              {error}
            </Text>
          )}
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="Create Account"
            onPress={handleSignup}
            variant="premium"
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
            Already have an account?
          </Text>
          <Button
            title="Sign In"
            onPress={() => navigation.navigate('Login')}
            variant="ghost"
            size="small"
          />
        </View>

        <Text variant="caption" color="tertiary" align="center" style={styles.terms}>
          By creating an account, you agree to our Terms of Service and Privacy Policy
        </Text>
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
    marginBottom: spacing['3xl'],
  },
  subtitle: {
    marginTop: spacing.sm,
  },
  formSection: {
    gap: spacing.lg,
  },
  error: {
    marginTop: spacing.sm,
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
  terms: {
    marginTop: spacing.lg,
  },
});

export default SignupScreen;
