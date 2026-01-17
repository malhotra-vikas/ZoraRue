/**
 * Reading Screen
 * For multi-card readings and deeper explorations
 */

import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';

import {
  Text,
  Button,
  Header,
  TarotCard,
  GlowBackground,
  SuggestionChips,
} from '@/components/ui';
import { ReadingMessage } from '@/components/chat';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { HomeStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Reading'>;
type RouteProp = NativeStackScreenProps<HomeStackParamList, 'Reading'>['route'];

interface CardPosition {
  id: string;
  name: string;
  label: string;
  interpretation?: string;
  isRevealed: boolean;
}

export const ReadingScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const { addReading } = useAppStore();

  const readingType = route.params?.type || 'daily';

  const [cards, setCards] = useState<CardPosition[]>([
    { id: '1', name: 'The Star', label: 'Past', isRevealed: false },
    { id: '2', name: 'The Lovers', label: 'Present', isRevealed: false },
    { id: '3', name: 'The Moon', label: 'Future', isRevealed: false },
  ]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [summary, setSummary] = useState('');

  const revealCard = (index: number) => {
    const interpretations = [
      "This card in the past position suggests that hope and faith have been guiding forces in your journey. You've been through a period of healing and renewal.",
      "In the present, The Lovers speaks to important choices and relationships that are defining your current path. This is about alignment with your values.",
      "Looking to the future, The Moon invites you to trust your intuition. There may be uncertainty ahead, but your inner wisdom will light the way.",
    ];

    setCards((prev) =>
      prev.map((card, i) =>
        i === index
          ? { ...card, isRevealed: true, interpretation: interpretations[i] }
          : card
      )
    );

    if (index === cards.length - 1) {
      setTimeout(() => {
        setSummary(
          "Together, these cards paint a picture of transformation. Your past experiences have prepared you for the choices you face now. Trust the journey—even when the path seems unclear, your intuition knows the way."
        );
        setIsComplete(true);
      }, 1000);
    } else {
      setCurrentCardIndex(index + 1);
    }
  };

  const handleContinueChat = () => {
    // Save reading to history
    addReading({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      type: 'three-card',
      cards: cards.map((card) => ({
        cardId: card.id,
        cardName: card.name,
        position: card.label,
        isReversed: false,
        interpretation: card.interpretation || '',
      })),
      summary,
    });

    navigation.navigate('Chat', {});
  };

  return (
    <GlowBackground variant="mystical" animated>
      <Header
        title={readingType === 'daily' ? 'Your Reading' : 'Three Card Spread'}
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
        {/* Cards Section */}
        <View style={styles.cardsSection}>
          <View style={styles.cardsRow}>
            {cards.map((card, index) => (
              <Animated.View
                key={card.id}
                entering={SlideInDown.delay(index * 200).duration(500)}
                style={styles.cardWrapper}
              >
                <Text variant="labelSmall" color="accent" align="center" style={styles.cardLabel}>
                  {card.label}
                </Text>
                <TarotCard
                  name={card.name}
                  isRevealed={card.isRevealed}
                  size="small"
                  onPress={
                    !card.isRevealed && index <= currentCardIndex
                      ? () => revealCard(index)
                      : undefined
                  }
                  glowing={card.isRevealed}
                />
              </Animated.View>
            ))}
          </View>

          {!cards[0].isRevealed && (
            <Text variant="bodyMedium" color="secondary" align="center" style={styles.instruction}>
              Tap each card to reveal its message
            </Text>
          )}
        </View>

        {/* Interpretations Section */}
        <View style={styles.interpretationsSection}>
          {cards.map(
            (card, index) =>
              card.isRevealed &&
              card.interpretation && (
                <Animated.View key={card.id} entering={FadeIn.delay(300)}>
                  <ReadingMessage
                    title={card.label}
                    interpretation={card.interpretation}
                    cardName={card.name}
                  />
                </Animated.View>
              )
          )}
        </View>

        {/* Summary Section */}
        {isComplete && (
          <Animated.View entering={FadeIn.delay(500)} style={styles.summarySection}>
            <View style={styles.divider} />
            <Text variant="headingSmall" color="accent" align="center">
              The Complete Picture
            </Text>
            <Text variant="mystical" color="secondary" align="center" style={styles.summaryText}>
              {summary}
            </Text>

            <View style={styles.actions}>
              <SuggestionChips
                suggestions={[
                  'Tell me more',
                  'What should I do?',
                  'Draw another card',
                ]}
                onSelect={() => navigation.navigate('Chat', {})}
              />

              <Button
                title="Continue Conversation"
                onPress={handleContinueChat}
                variant="primary"
                fullWidth
              />
            </View>
          </Animated.View>
        )}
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
  cardsSection: {
    paddingTop: spacing.xl,
    paddingBottom: spacing['2xl'],
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.md,
  },
  cardWrapper: {
    alignItems: 'center',
  },
  cardLabel: {
    marginBottom: spacing.sm,
  },
  instruction: {
    marginTop: spacing.xl,
  },
  interpretationsSection: {
    gap: spacing.md,
  },
  summarySection: {
    marginTop: spacing.xl,
  },
  divider: {
    height: 1,
    backgroundColor: colors.ui.border,
    marginBottom: spacing.xl,
  },
  summaryText: {
    marginTop: spacing.lg,
    lineHeight: 26,
  },
  actions: {
    marginTop: spacing['2xl'],
    gap: spacing.xl,
  },
});

export default ReadingScreen;
