/**
 * Reader Profile Screen
 * Detailed view of a reader with option to start conversation
 */

import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import { CommonActions } from '@react-navigation/native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

import {
  Text,
  Button,
  Avatar,
  Header,
  Card,
  GlowBackground,
  Chip,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { DiscoverStackParamList, RootStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<DiscoverStackParamList, 'ReaderProfile'>;
type RouteProp = NativeStackScreenProps<DiscoverStackParamList, 'ReaderProfile'>['route'];

// Full reader data
const readerData: Record<string, {
  name: string;
  specialty: string;
  description: string;
  voiceStyle: string;
  background: string;
  readingStyle: string;
  specialties: string[];
  isPremium: boolean;
}> = {
  zora: {
    name: 'Zora Rue',
    specialty: 'Intuitive Guidance',
    description: 'A gentle, wise guide who helps you find clarity in life\'s quiet moments.',
    voiceStyle: 'Calm and reassuring',
    background: 'Zora has been reading tarot for over two decades. Her approach combines traditional wisdom with modern intuition, creating a safe space for reflection and growth.',
    readingStyle: 'Empathetic and thoughtful, Zora takes her time with each card, drawing out the deeper meanings that resonate with your personal journey.',
    specialties: ['Life Guidance', 'Daily Reflection', 'Emotional Clarity', 'Decision Making'],
    isPremium: false,
  },
  luna: {
    name: 'Luna Vesper',
    specialty: 'Emotional Healing',
    description: 'Specializes in matters of the heart and emotional well-being.',
    voiceStyle: 'Warm and compassionate',
    background: 'Luna\'s gift for emotional insight developed through her own journey of healing. She brings deep empathy and understanding to every reading.',
    readingStyle: 'Luna focuses on the emotional currents beneath the surface, helping you understand and process complex feelings with grace.',
    specialties: ['Relationships', 'Self-Love', 'Healing', 'Emotional Intelligence'],
    isPremium: false,
  },
  orion: {
    name: 'Orion Grey',
    specialty: 'Career & Life Path',
    description: 'Focused on professional growth and life direction.',
    voiceStyle: 'Direct and insightful',
    background: 'With a background in leadership coaching and tarot, Orion bridges the practical and mystical to help you navigate career and life decisions.',
    readingStyle: 'Orion\'s readings are actionable and clear, providing concrete guidance while honoring the intuitive wisdom of the cards.',
    specialties: ['Career Growth', 'Life Transitions', 'Goal Setting', 'Leadership'],
    isPremium: true,
  },
  celeste: {
    name: 'Celeste Nova',
    specialty: 'Spiritual Growth',
    description: 'Guides you on your spiritual journey with ancient wisdom.',
    voiceStyle: 'Mystical and profound',
    background: 'Celeste has studied esoteric traditions across cultures, synthesizing diverse wisdom into her unique approach to spiritual guidance.',
    readingStyle: 'Her readings transcend the everyday, connecting you with higher wisdom and helping you access your own spiritual gifts.',
    specialties: ['Spiritual Awakening', 'Meditation', 'Past Lives', 'Cosmic Connection'],
    isPremium: true,
  },
};

export const ReaderProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const { setSelectedReader, subscription } = useAppStore();

  const readerId = route.params.readerId;
  const reader = readerData[readerId];

  if (!reader) {
    return null;
  }

  const canAccess = !reader.isPremium || subscription.isActive;

  const handleStartConversation = () => {
    if (!canAccess) {
      navigation.dispatch(
        CommonActions.navigate({
          name: 'Modal',
          params: { screen: 'Paywall', params: { source: 'reader_profile' } },
        })
      );
      return;
    }

    setSelectedReader({
      id: readerId,
      name: reader.name,
      specialty: reader.specialty,
      description: reader.description,
      voiceStyle: reader.voiceStyle,
    });

    navigation.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'Home',
          params: { screen: 'Chat', params: { readerId } },
        },
      })
    );
  };

  const handleVoiceConversation = () => {
    if (!canAccess) {
      navigation.dispatch(
        CommonActions.navigate({
          name: 'Modal',
          params: { screen: 'Paywall', params: { source: 'reader_profile' } },
        })
      );
      return;
    }

    setSelectedReader({
      id: readerId,
      name: reader.name,
      specialty: reader.specialty,
      description: reader.description,
      voiceStyle: reader.voiceStyle,
    });

    navigation.dispatch(
      CommonActions.navigate({
        name: 'Main',
        params: {
          screen: 'Home',
          params: { screen: 'Voice', params: { readerId } },
        },
      })
    );
  };

  return (
    <GlowBackground variant="mystical" animated>
      <Header
        leftAction={{
          icon: '←',
          onPress: () => navigation.goBack(),
        }}
        transparent
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.profileHeader}>
          <Avatar name={reader.name} size="xlarge" />
          <View style={styles.nameSection}>
            <View style={styles.nameRow}>
              <Text variant="displaySmall" color="primary">
                {reader.name}
              </Text>
              {reader.isPremium && <Chip label="Premium" variant="premium" />}
            </View>
            <Text variant="labelLarge" color="accent">
              {reader.specialty}
            </Text>
          </View>
        </Animated.View>

        {/* Description */}
        <Animated.View entering={SlideInUp.delay(200).duration(400)}>
          <Text variant="mystical" color="secondary" align="center" style={styles.description}>
            {reader.description}
          </Text>
        </Animated.View>

        {/* Voice Style */}
        <Animated.View entering={SlideInUp.delay(300).duration(400)}>
          <Card variant="glass" style={styles.voiceCard}>
            <Text variant="labelSmall" color="tertiary">Voice Style</Text>
            <Text variant="bodyLarge" color="primary">{reader.voiceStyle}</Text>
          </Card>
        </Animated.View>

        {/* Specialties */}
        <Animated.View entering={SlideInUp.delay(400).duration(400)} style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Specialties
          </Text>
          <View style={styles.specialties}>
            {reader.specialties.map((specialty, index) => (
              <Chip key={index} label={specialty} variant="outline" />
            ))}
          </View>
        </Animated.View>

        {/* Background */}
        <Animated.View entering={SlideInUp.delay(500).duration(400)} style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Background
          </Text>
          <Text variant="bodyMedium" color="secondary" style={styles.bodyText}>
            {reader.background}
          </Text>
        </Animated.View>

        {/* Reading Style */}
        <Animated.View entering={SlideInUp.delay(600).duration(400)} style={styles.section}>
          <Text variant="labelSmall" color="tertiary" style={styles.sectionTitle}>
            Reading Style
          </Text>
          <Text variant="bodyMedium" color="secondary" style={styles.bodyText}>
            {reader.readingStyle}
          </Text>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View entering={SlideInUp.delay(700).duration(400)} style={styles.actions}>
          <Button
            title={canAccess ? 'Start Chat' : 'Unlock with Premium'}
            onPress={handleStartConversation}
            variant={canAccess ? 'primary' : 'premium'}
            size="large"
            fullWidth
          />
          <Button
            title={canAccess ? 'Voice Conversation' : 'Premium Feature'}
            onPress={handleVoiceConversation}
            variant="outline"
            size="large"
            fullWidth
            icon={<Text>🎤</Text>}
            disabled={!canAccess}
          />
        </Animated.View>
      </ScrollView>
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  container: {
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing['4xl'],
  },
  profileHeader: {
    alignItems: 'center',
    paddingTop: spacing.xl,
  },
  nameSection: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  description: {
    marginTop: spacing.xl,
    lineHeight: 26,
  },
  voiceCard: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    alignItems: 'center',
  },
  section: {
    marginTop: spacing.xl,
  },
  sectionTitle: {
    marginBottom: spacing.md,
  },
  specialties: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  bodyText: {
    lineHeight: 24,
  },
  actions: {
    marginTop: spacing['3xl'],
    gap: spacing.md,
  },
});

export default ReaderProfileScreen;
