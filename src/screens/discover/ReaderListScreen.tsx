/**
 * Reader List Screen
 * Browse available tarot readers
 */

import React from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Avatar,
  Card,
  LargeHeader,
  GlowBackground,
  Chip,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { DiscoverStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<DiscoverStackParamList, 'ReaderList'>;

interface Reader {
  id: string;
  name: string;
  specialty: string;
  description: string;
  voiceStyle: string;
  isAvailable: boolean;
  isPremium: boolean;
}

const readers: Reader[] = [
  {
    id: 'zora',
    name: 'Zora Rue',
    specialty: 'Intuitive Guidance',
    description: 'A gentle, wise guide who helps you find clarity in life\'s quiet moments. Perfect for nightly reflection.',
    voiceStyle: 'Calm and reassuring',
    isAvailable: true,
    isPremium: false,
  },
  {
    id: 'luna',
    name: 'Luna Vesper',
    specialty: 'Emotional Healing',
    description: 'Specializes in matters of the heart and emotional well-being. Her readings focus on love, relationships, and self-compassion.',
    voiceStyle: 'Warm and compassionate',
    isAvailable: true,
    isPremium: false,
  },
  {
    id: 'orion',
    name: 'Orion Grey',
    specialty: 'Career & Life Path',
    description: 'Focused on professional growth and life direction. Ideal for those navigating career decisions and life transitions.',
    voiceStyle: 'Direct and insightful',
    isAvailable: true,
    isPremium: true,
  },
  {
    id: 'celeste',
    name: 'Celeste Nova',
    specialty: 'Spiritual Growth',
    description: 'Guides you on your spiritual journey with deep wisdom from ancient traditions. For seekers of higher consciousness.',
    voiceStyle: 'Mystical and profound',
    isAvailable: false,
    isPremium: true,
  },
];

export const ReaderListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { selectedReader, setSelectedReader } = useAppStore();

  const handleSelectReader = async (reader: Reader) => {
    if (!reader.isAvailable) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.navigate('ReaderProfile', { readerId: reader.id });
  };

  const renderReader = ({ item, index }: { item: Reader; index: number }) => {
    const isSelected = selectedReader?.id === item.id;

    return (
      <Animated.View entering={SlideInRight.delay(index * 100).duration(400)}>
        <Pressable
          onPress={() => handleSelectReader(item)}
          disabled={!item.isAvailable}
        >
          <Card
            variant={isSelected ? 'elevated' : 'default'}
            padding="large"
            style={[
              styles.readerCard,
              isSelected && styles.readerCardSelected,
              !item.isAvailable && styles.readerCardUnavailable,
            ]}
          >
            <View style={styles.readerHeader}>
              <Avatar name={item.name} size="large" />
              <View style={styles.readerInfo}>
                <View style={styles.nameRow}>
                  <Text variant="headingSmall" color={item.isAvailable ? 'primary' : 'tertiary'}>
                    {item.name}
                  </Text>
                  {item.isPremium && (
                    <Chip label="Premium" variant="premium" />
                  )}
                </View>
                <Text variant="labelMedium" color="accent">
                  {item.specialty}
                </Text>
                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: item.isAvailable ? colors.semantic.success : colors.charcoal[500] },
                    ]}
                  />
                  <Text variant="caption" color="tertiary">
                    {item.isAvailable ? 'Available' : 'Coming Soon'}
                  </Text>
                </View>
              </View>
            </View>

            <Text
              variant="bodySmall"
              color={item.isAvailable ? 'secondary' : 'tertiary'}
              style={styles.description}
            >
              {item.description}
            </Text>

            <View style={styles.voiceStyle}>
              <Text variant="caption" color="tertiary">
                Voice: {item.voiceStyle}
              </Text>
            </View>

            {isSelected && (
              <View style={styles.selectedBadge}>
                <Text variant="labelSmall" color={colors.gold[400]}>
                  ✓ Current Reader
                </Text>
              </View>
            )}
          </Card>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <GlowBackground variant="subtle" animated>
      <LargeHeader
        title="Readers"
        subtitle="Find your guide"
        rightAction={{
          icon: '🔍',
          onPress: () => {},
        }}
      />

      <FlatList
        data={readers}
        renderItem={renderReader}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  list: {
    padding: spacing['2xl'],
    paddingBottom: spacing['6xl'],
  },
  separator: {
    height: spacing.lg,
  },
  readerCard: {
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  readerCardSelected: {
    borderColor: colors.gold[400],
    backgroundColor: colors.transparent.gold10,
  },
  readerCardUnavailable: {
    opacity: 0.6,
  },
  readerHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  readerInfo: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: spacing.xs,
  },
  description: {
    lineHeight: 20,
  },
  voiceStyle: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  selectedBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: colors.transparent.gold10,
    borderRadius: borderRadius.chip,
  },
});

export default ReaderListScreen;
