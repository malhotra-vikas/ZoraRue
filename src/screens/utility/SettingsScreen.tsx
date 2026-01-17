/**
 * Settings Screen
 * Account, privacy, and app preferences
 */

import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Switch, Pressable, Alert } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Card,
  LargeHeader,
  GlowBackground,
  Avatar,
  Button,
  ConfirmModal,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  type: 'toggle' | 'action' | 'info';
  value?: boolean;
  onPress?: () => void;
  destructive?: boolean;
}

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user, subscription, reset, setAuthenticated } = useAppStore();

  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleLogout = () => {
    reset();
    setAuthenticated(false);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Onboarding' }],
      })
    );
  };

  const handleDeleteAccount = () => {
    // In real app, would call API to delete account
    reset();
    setAuthenticated(false);
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Onboarding' }],
      })
    );
  };

  const renderSettingItem = (item: SettingItem) => {
    const handlePress = async () => {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      item.onPress?.();
    };

    return (
      <Pressable
        key={item.id}
        onPress={item.type === 'action' ? handlePress : undefined}
        style={styles.settingItem}
      >
        <View style={styles.settingInfo}>
          <Text
            variant="bodyLarge"
            color={item.destructive ? colors.semantic.error : 'primary'}
          >
            {item.title}
          </Text>
          {item.subtitle && (
            <Text variant="bodySmall" color="tertiary" style={styles.settingSubtitle}>
              {item.subtitle}
            </Text>
          )}
        </View>

        {item.type === 'toggle' && (
          <Switch
            value={item.value}
            onValueChange={item.onPress}
            trackColor={{ false: colors.charcoal[600], true: colors.gold[500] }}
            thumbColor={colors.text.primary}
          />
        )}

        {item.type === 'action' && (
          <Text variant="bodyMedium" color="tertiary">›</Text>
        )}

        {item.type === 'info' && (
          <Text variant="bodyMedium" color="accent">{item.subtitle}</Text>
        )}
      </Pressable>
    );
  };

  return (
    <GlowBackground variant="subtle" animated={false}>
      <LargeHeader title="Settings" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <View style={styles.section}>
          <Card variant="default" padding="large" style={styles.profileCard}>
            <View style={styles.profileRow}>
              <Avatar name={user?.name || 'User'} size="large" />
              <View style={styles.profileInfo}>
                <Text variant="headingSmall" color="primary">
                  {user?.name || 'Anonymous'}
                </Text>
                <Text variant="bodySmall" color="tertiary">
                  {user?.email || 'No email'}
                </Text>
              </View>
            </View>

            <View style={styles.subscriptionBadge}>
              <Text variant="labelSmall" color={subscription.isActive ? colors.gold[400] : 'tertiary'}>
                {subscription.isActive ? '✧ Premium Member' : 'Free Account'}
              </Text>
            </View>

            {!subscription.isActive && (
              <Button
                title="Upgrade to Premium"
                onPress={() => navigation.navigate('Modal' as never, { screen: 'Paywall' } as never)}
                variant="premium"
                fullWidth
                style={styles.upgradeButton}
              />
            )}
          </Card>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Notifications
          </Text>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'notifications',
              title: 'Push Notifications',
              subtitle: 'Receive updates and reminders',
              type: 'toggle',
              value: notifications,
              onPress: () => setNotifications(!notifications),
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'daily-reminder',
              title: 'Daily Card Reminder',
              subtitle: 'Remind me to draw my daily card',
              type: 'toggle',
              value: dailyReminder,
              onPress: () => setDailyReminder(!dailyReminder),
            })}
          </Card>
        </View>

        {/* Experience */}
        <View style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Experience
          </Text>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'voice',
              title: 'Voice Conversations',
              subtitle: 'Enable voice input and responses',
              type: 'toggle',
              value: voiceEnabled,
              onPress: () => setVoiceEnabled(!voiceEnabled),
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'haptics',
              title: 'Haptic Feedback',
              subtitle: 'Feel subtle vibrations',
              type: 'toggle',
              value: haptics,
              onPress: () => setHaptics(!haptics),
            })}
          </Card>
        </View>

        {/* Privacy */}
        <View style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Privacy & Data
          </Text>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'memory',
              title: 'Memory Settings',
              subtitle: 'Manage what Zora remembers',
              type: 'action',
              onPress: () => {},
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'export',
              title: 'Export My Data',
              type: 'action',
              onPress: () => {},
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'clear-history',
              title: 'Clear Reading History',
              type: 'action',
              onPress: () => {},
            })}
          </Card>
        </View>

        {/* Support */}
        <View style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Support
          </Text>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'help',
              title: 'Help Center',
              type: 'action',
              onPress: () => {},
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'feedback',
              title: 'Send Feedback',
              type: 'action',
              onPress: () => {},
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'rate',
              title: 'Rate Zora Rue',
              type: 'action',
              onPress: () => {},
            })}
          </Card>
        </View>

        {/* Legal */}
        <View style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Legal
          </Text>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'terms',
              title: 'Terms of Service',
              type: 'action',
              onPress: () => {},
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'privacy',
              title: 'Privacy Policy',
              type: 'action',
              onPress: () => {},
            })}
          </Card>
        </View>

        {/* Account Actions */}
        <View style={styles.section}>
          <Card variant="default" padding="none">
            {renderSettingItem({
              id: 'logout',
              title: 'Sign Out',
              type: 'action',
              onPress: () => setShowLogoutModal(true),
            })}
            <View style={styles.divider} />
            {renderSettingItem({
              id: 'delete',
              title: 'Delete Account',
              type: 'action',
              destructive: true,
              onPress: () => setShowDeleteModal(true),
            })}
          </Card>
        </View>

        {/* Version */}
        <View style={styles.versionSection}>
          <Text variant="caption" color="tertiary" align="center">
            Zora Rue v1.0.0
          </Text>
          <Text variant="caption" color="tertiary" align="center">
            Made with ✧ for quiet moments
          </Text>
        </View>
      </ScrollView>

      {/* Modals */}
      <ConfirmModal
        visible={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={() => {
          setShowLogoutModal(false);
          handleLogout();
        }}
        title="Sign Out"
        message="Are you sure you want to sign out? You'll need to sign in again to access your readings."
        confirmText="Sign Out"
        cancelText="Cancel"
      />

      <ConfirmModal
        visible={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={() => {
          setShowDeleteModal(false);
          handleDeleteAccount();
        }}
        title="Delete Account"
        message="This action cannot be undone. All your readings and data will be permanently deleted."
        confirmText="Delete"
        cancelText="Cancel"
        destructive
      />
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['6xl'],
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    marginLeft: spacing.sm,
  },
  profileCard: {
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfo: {
    marginLeft: spacing.lg,
    flex: 1,
  },
  subscriptionBadge: {
    alignSelf: 'flex-start',
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.transparent.gold10,
    borderRadius: borderRadius.chip,
  },
  upgradeButton: {
    marginTop: spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingSubtitle: {
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.ui.border,
    marginLeft: spacing.lg,
  },
  versionSection: {
    marginTop: spacing.xl,
    marginBottom: spacing['2xl'],
    gap: spacing.xs,
  },
});

export default SettingsScreen;
