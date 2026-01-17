/**
 * Card Detail Screen
 * Full card view with detailed meaning
 */

import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';

import {
  Text,
  Button,
  TarotCard,
} from '@/components/ui';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';

// Card meanings database
const cardMeanings: Record<string, {
  name: string;
  arcana: string;
  keywords: string[];
  upright: string;
  reversed: string;
  love: string;
  career: string;
  spiritual: string;
}> = {
  'the-star': {
    name: 'The Star',
    arcana: 'Major Arcana',
    keywords: ['Hope', 'Faith', 'Renewal', 'Serenity', 'Inspiration'],
    upright: 'The Star brings hope after difficult times. This card indicates a period of healing, renewal, and spiritual insight. Trust that the universe is guiding you toward your highest path.',
    reversed: 'When reversed, The Star may indicate feelings of hopelessness or disconnection from your spiritual self. Take time to reconnect with what gives you hope.',
    love: 'In love, The Star promises healing and renewed hope. If you\'ve been through heartbreak, better days are coming. For those in relationships, it signifies deepening spiritual connection.',
    career: 'The Star suggests following your true calling. This is a time to pursue work that inspires you and aligns with your values. Success comes through authenticity.',
    spiritual: 'This is a powerful card for spiritual growth. You\'re being called to connect with your higher self and trust in divine guidance.',
  },
  // Add more cards as needed
};

export const CardDetailScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<any>();

  const cardId = route.params?.cardId || 'the-star';
  const cardName = route.params?.cardName || 'The Star';
  const card = cardMeanings[cardId] || cardMeanings['the-star'];

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={handleClose} />

      <Animated.View entering={SlideInUp.duration(400)} style={styles.content}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable onPress={handleClose} style={styles.closeButton}>
              <Text variant="headingMedium" color="secondary">✕</Text>
            </Pressable>
          </View>

          {/* Card */}
          <Animated.View entering={FadeIn.delay(200)} style={styles.cardContainer}>
            <TarotCard
              name={card.name}
              isRevealed={true}
              size="medium"
              glowing
            />
          </Animated.View>

          {/* Card Info */}
          <View style={styles.cardInfo}>
            <Text variant="displaySmall" color="primary" align="center">
              {card.name}
            </Text>
            <Text variant="labelMedium" color="accent" align="center">
              {card.arcana}
            </Text>
          </View>

          {/* Keywords */}
          <View style={styles.keywordsContainer}>
            {card.keywords.map((keyword, index) => (
              <View key={index} style={styles.keywordTag}>
                <Text variant="labelSmall" color={colors.gold[400]}>
                  {keyword}
                </Text>
              </View>
            ))}
          </View>

          {/* Meanings */}
          <View style={styles.meaningsSection}>
            <View style={styles.meaningCard}>
              <Text variant="labelSmall" color="tertiary">
                Upright Meaning
              </Text>
              <Text variant="bodyMedium" color="secondary" style={styles.meaningText}>
                {card.upright}
              </Text>
            </View>

            <View style={styles.meaningCard}>
              <Text variant="labelSmall" color="tertiary">
                Reversed Meaning
              </Text>
              <Text variant="bodyMedium" color="secondary" style={styles.meaningText}>
                {card.reversed}
              </Text>
            </View>

            <View style={styles.meaningCard}>
              <View style={styles.meaningHeader}>
                <Text variant="bodyMedium">💕</Text>
                <Text variant="labelMedium" color="primary" style={styles.meaningTitle}>
                  Love & Relationships
                </Text>
              </View>
              <Text variant="bodySmall" color="secondary" style={styles.meaningText}>
                {card.love}
              </Text>
            </View>

            <View style={styles.meaningCard}>
              <View style={styles.meaningHeader}>
                <Text variant="bodyMedium">💼</Text>
                <Text variant="labelMedium" color="primary" style={styles.meaningTitle}>
                  Career & Finance
                </Text>
              </View>
              <Text variant="bodySmall" color="secondary" style={styles.meaningText}>
                {card.career}
              </Text>
            </View>

            <View style={styles.meaningCard}>
              <View style={styles.meaningHeader}>
                <Text variant="bodyMedium">✧</Text>
                <Text variant="labelMedium" color="primary" style={styles.meaningTitle}>
                  Spiritual Growth
                </Text>
              </View>
              <Text variant="bodySmall" color="secondary" style={styles.meaningText}>
                {card.spiritual}
              </Text>
            </View>
          </View>

          {/* Action */}
          <View style={styles.actionSection}>
            <Button
              title="Ask Zora About This Card"
              onPress={handleClose}
              variant="primary"
              fullWidth
            />
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.ui.overlay,
  },
  content: {
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius.modal,
    borderTopRightRadius: borderRadius.modal,
    maxHeight: '90%',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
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
  cardContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  cardInfo: {
    marginBottom: spacing.xl,
  },
  keywordsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
  },
  keywordTag: {
    backgroundColor: colors.transparent.gold10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.chip,
    borderWidth: 1,
    borderColor: colors.transparent.gold20,
  },
  meaningsSection: {
    gap: spacing.lg,
  },
  meaningCard: {
    backgroundColor: colors.background.tertiary,
    borderRadius: borderRadius.card,
    padding: spacing.lg,
  },
  meaningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  meaningTitle: {
    marginLeft: spacing.sm,
  },
  meaningText: {
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  actionSection: {
    marginTop: spacing.xl,
  },
});

export default CardDetailScreen;
