/**
 * History Screen
 * Reading history and past conversations
 */

import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

import {
  Text,
  Card,
  LargeHeader,
  GlowBackground,
  Chip,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';

interface HistoryItem {
  id: string;
  date: string;
  type: 'daily' | 'question' | 'three-card' | 'voice';
  title: string;
  summary: string;
  cards: string[];
}

// Sample history data
const sampleHistory: HistoryItem[] = [
  {
    id: '1',
    date: new Date().toISOString(),
    type: 'daily',
    title: 'Daily Card',
    summary: 'The Star appeared, bringing hope and renewal to your day.',
    cards: ['The Star'],
  },
  {
    id: '2',
    date: new Date(Date.now() - 86400000).toISOString(),
    type: 'three-card',
    title: 'Three Card Reading',
    summary: 'A journey from uncertainty to clarity revealed itself.',
    cards: ['The Moon', 'The Hermit', 'The Sun'],
  },
  {
    id: '3',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    type: 'voice',
    title: 'Voice Conversation',
    summary: 'We explored your feelings about an upcoming decision.',
    cards: ['The Chariot'],
  },
  {
    id: '4',
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    type: 'daily',
    title: 'Daily Card',
    summary: 'The Empress brought abundance and creativity to focus.',
    cards: ['The Empress'],
  },
];

type FilterType = 'all' | 'daily' | 'readings' | 'voice';

export const HistoryScreen: React.FC = () => {
  const { readings } = useAppStore();
  const [filter, setFilter] = useState<FilterType>('all');

  // Combine stored readings with sample data for demo
  const allHistory = sampleHistory;

  const filteredHistory = allHistory.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'daily') return item.type === 'daily';
    if (filter === 'readings') return item.type === 'three-card' || item.type === 'question';
    if (filter === 'voice') return item.type === 'voice';
    return true;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    }
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getTypeIcon = (type: HistoryItem['type']) => {
    switch (type) {
      case 'daily':
        return '☀';
      case 'three-card':
        return '✧✧✧';
      case 'voice':
        return '🎤';
      default:
        return '✧';
    }
  };

  const renderHistoryItem = ({ item, index }: { item: HistoryItem; index: number }) => (
    <Animated.View entering={SlideInRight.delay(index * 50).duration(300)}>
      <Card variant="default" padding="medium" style={styles.historyCard}>
        <View style={styles.cardHeader}>
          <View style={styles.typeIcon}>
            <Text variant="bodyMedium">{getTypeIcon(item.type)}</Text>
          </View>
          <View style={styles.cardInfo}>
            <Text variant="headingSmall" color="primary">
              {item.title}
            </Text>
            <Text variant="caption" color="tertiary">
              {formatDate(item.date)}
            </Text>
          </View>
        </View>

        <Text variant="bodySmall" color="secondary" style={styles.summary}>
          {item.summary}
        </Text>

        <View style={styles.cardsRow}>
          {item.cards.map((card, i) => (
            <View key={i} style={styles.cardTag}>
              <Text variant="caption" color="accent">
                {card}
              </Text>
            </View>
          ))}
        </View>
      </Card>
    </Animated.View>
  );

  const renderEmptyState = () => (
    <Animated.View entering={FadeIn} style={styles.emptyState}>
      <Text variant="displaySmall" style={styles.emptyIcon}>☽</Text>
      <Text variant="headingMedium" color="secondary" align="center">
        No readings yet
      </Text>
      <Text variant="bodyMedium" color="tertiary" align="center" style={styles.emptyText}>
        Your reading history will appear here after your first card draw.
      </Text>
    </Animated.View>
  );

  return (
    <GlowBackground variant="subtle" animated={false}>
      <LargeHeader
        title="History"
        subtitle={`${filteredHistory.length} reading${filteredHistory.length !== 1 ? 's' : ''}`}
      />

      {/* Filters */}
      <View style={styles.filters}>
        {(['all', 'daily', 'readings', 'voice'] as FilterType[]).map((filterType) => (
          <Chip
            key={filterType}
            label={filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            selected={filter === filterType}
            onPress={() => setFilter(filterType)}
          />
        ))}
      </View>

      <FlatList
        data={filteredHistory}
        renderItem={renderHistoryItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={renderEmptyState}
      />
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  filters: {
    flexDirection: 'row',
    paddingHorizontal: spacing['2xl'],
    paddingBottom: spacing.lg,
    gap: spacing.sm,
  },
  list: {
    padding: spacing['2xl'],
    paddingBottom: spacing['6xl'],
  },
  separator: {
    height: spacing.md,
  },
  historyCard: {
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  typeIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.tertiary,
    borderRadius: 20,
    marginRight: spacing.md,
  },
  cardInfo: {
    flex: 1,
  },
  summary: {
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  cardsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  cardTag: {
    backgroundColor: colors.transparent.gold10,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.chip,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing['6xl'],
  },
  emptyIcon: {
    fontSize: 48,
    color: colors.charcoal[500],
    marginBottom: spacing.xl,
  },
  emptyText: {
    marginTop: spacing.md,
    paddingHorizontal: spacing['3xl'],
  },
});

export default HistoryScreen;
