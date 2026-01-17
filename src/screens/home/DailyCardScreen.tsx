/**
 * Daily Card Screen
 * The heart of the daily ritual experience
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Button,
  TarotCard,
  GlowBackground,
  Candlelight,
  LargeHeader,
  SuggestionChips,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { HomeStackParamList } from '@/navigation/types';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'DailyCard'>;

// Sample tarot cards
const tarotCards = [
  { id: 'fool', name: 'The Fool', meaning: 'New beginnings, innocence, spontaneity' },
  { id: 'magician', name: 'The Magician', meaning: 'Manifestation, resourcefulness, power' },
  { id: 'high-priestess', name: 'The High Priestess', meaning: 'Intuition, sacred knowledge, mystery' },
  { id: 'empress', name: 'The Empress', meaning: 'Femininity, beauty, nature, abundance' },
  { id: 'emperor', name: 'The Emperor', meaning: 'Authority, structure, control, fatherhood' },
  { id: 'hierophant', name: 'The Hierophant', meaning: 'Spiritual wisdom, tradition, conformity' },
  { id: 'lovers', name: 'The Lovers', meaning: 'Love, harmony, relationships, values' },
  { id: 'chariot', name: 'The Chariot', meaning: 'Control, willpower, determination, success' },
  { id: 'strength', name: 'Strength', meaning: 'Courage, patience, inner strength, compassion' },
  { id: 'hermit', name: 'The Hermit', meaning: 'Soul searching, introspection, inner guidance' },
  { id: 'wheel', name: 'Wheel of Fortune', meaning: 'Good luck, karma, life cycles, destiny' },
  { id: 'star', name: 'The Star', meaning: 'Hope, faith, purpose, renewal, spirituality' },
  { id: 'moon', name: 'The Moon', meaning: 'Illusion, fear, anxiety, subconscious, intuition' },
  { id: 'sun', name: 'The Sun', meaning: 'Positivity, fun, warmth, success, vitality' },
];

export const DailyCardScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { dailyCard, setDailyCard, revealDailyCard, selectedReader } = useAppStore();

  const [isDrawing, setIsDrawing] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [currentCard, setCurrentCard] = useState<typeof tarotCards[0] | null>(null);
  const [interpretation, setInterpretation] = useState('');

  const cardY = useSharedValue(SCREEN_HEIGHT);
  const cardScale = useSharedValue(0.8);
  const contentOpacity = useSharedValue(1);

  // Check if we already have today's card
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (dailyCard && dailyCard.date === today) {
      const card = tarotCards.find((c) => c.id === dailyCard.cardId);
      if (card) {
        setCurrentCard(card);
        setIsRevealed(dailyCard.isRevealed);
        if (dailyCard.interpretation) {
          setInterpretation(dailyCard.interpretation);
        }
        cardY.value = 0;
        cardScale.value = 1;
      }
    }
  }, [dailyCard]);

  const drawCard = async () => {
    setIsDrawing(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Fade out content
    contentOpacity.value = withTiming(0, { duration: 300 });

    // Pick a random card
    const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
    setCurrentCard(randomCard);

    // Animate card in
    cardY.value = withDelay(
      300,
      withSpring(0, { damping: 15, stiffness: 100 })
    );
    cardScale.value = withDelay(
      300,
      withSpring(1, { damping: 15, stiffness: 100 })
    );

    // Save daily card
    const today = new Date().toISOString().split('T')[0];
    setDailyCard({
      date: today,
      cardId: randomCard.id,
      cardName: randomCard.name,
      isRevealed: false,
    });

    setTimeout(() => {
      setIsDrawing(false);
    }, 800);
  };

  const revealCard = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setIsRevealed(true);

    // Generate interpretation
    const newInterpretation = `Today, ${currentCard?.name} appears in your reading. This card speaks to ${currentCard?.meaning.toLowerCase()}. Take a moment to reflect on how this energy might be present in your day. What opportunities might arise? What inner wisdom is waiting to be discovered?`;
    setInterpretation(newInterpretation);
    revealDailyCard(newInterpretation);
  };

  const handleSuggestion = (suggestion: string) => {
    navigation.navigate('Chat', {});
  };

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: cardY.value },
      { scale: cardScale.value },
    ],
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
  }));

  const suggestions = [
    'Tell me more about this card',
    'How does this apply to my work?',
    'What should I focus on today?',
  ];

  return (
    <GlowBackground variant="candlelight" animated>
      <Candlelight intensity="medium" />

      <LargeHeader
        title="Daily Card"
        subtitle={new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        })}
        rightAction={{
          icon: '☰',
          onPress: () => {},
        }}
      />

      <View style={styles.container}>
        {!currentCard ? (
          <Animated.View style={[styles.drawSection, contentStyle]}>
            <View style={styles.mysticalText}>
              <Text variant="mystical" color="secondary" align="center">
                The cards await your presence
              </Text>
              <Text variant="quote" color="accent" align="center" style={styles.quote}>
                "What guidance do you seek today?"
              </Text>
            </View>

            <Button
              title="Draw Your Card"
              onPress={drawCard}
              variant="premium"
              size="large"
              loading={isDrawing}
            />
          </Animated.View>
        ) : (
          <>
            <Animated.View style={[styles.cardSection, cardStyle]}>
              <TarotCard
                name={currentCard.name}
                meaning={currentCard.meaning}
                isRevealed={isRevealed}
                onPress={isRevealed ? undefined : revealCard}
                glowing={isRevealed}
                floating={isRevealed}
                size="large"
              />

              {!isRevealed && (
                <Text variant="bodyMedium" color="secondary" align="center" style={styles.tapHint}>
                  Tap the card to reveal
                </Text>
              )}
            </Animated.View>

            {isRevealed && (
              <Animated.View
                entering={FadeIn.delay(500).duration(600)}
                style={styles.interpretationSection}
              >
                <Text variant="headingSmall" color="accent" align="center">
                  {currentCard.name}
                </Text>
                <Text
                  variant="mystical"
                  color="secondary"
                  align="center"
                  style={styles.interpretation}
                >
                  {interpretation}
                </Text>

                <View style={styles.actionsSection}>
                  <SuggestionChips
                    suggestions={suggestions}
                    onSelect={handleSuggestion}
                  />

                  <View style={styles.buttons}>
                    <Button
                      title="Chat with Zora"
                      onPress={() => navigation.navigate('Chat', {})}
                      variant="primary"
                      fullWidth
                    />
                    <Button
                      title="Voice Conversation"
                      onPress={() => navigation.navigate('Voice', {})}
                      variant="outline"
                      fullWidth
                      icon={<Text>🎤</Text>}
                    />
                  </View>
                </View>
              </Animated.View>
            )}
          </>
        )}
      </View>
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing['2xl'],
  },
  drawSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing['4xl'],
  },
  mysticalText: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  quote: {
    marginTop: spacing.md,
  },
  cardSection: {
    alignItems: 'center',
    paddingTop: spacing['2xl'],
  },
  tapHint: {
    marginTop: spacing.xl,
  },
  interpretationSection: {
    flex: 1,
    paddingTop: spacing['2xl'],
  },
  interpretation: {
    marginTop: spacing.lg,
    lineHeight: 26,
  },
  actionsSection: {
    marginTop: spacing['2xl'],
    gap: spacing.xl,
  },
  buttons: {
    gap: spacing.md,
    paddingBottom: spacing['3xl'],
  },
});

export default DailyCardScreen;
