/**
 * ChatBubble Component
 * Message bubbles for chat conversations
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, { FadeIn, SlideInLeft, SlideInRight } from 'react-native-reanimated';

import { Text } from '../ui/Text';
import { Avatar } from '../ui/Avatar';
import { TypingIndicator } from '../ui/TypingIndicator';
import { colors } from '@/theme/colors';
import { borderRadius, dimensions, spacing } from '@/theme/spacing';

type MessageType = 'user' | 'assistant' | 'system';

interface ChatBubbleProps {
  message: string;
  type: MessageType;
  timestamp?: string;
  isTyping?: boolean;
  showAvatar?: boolean;
  avatarName?: string;
  style?: ViewStyle;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  type,
  timestamp,
  isTyping = false,
  showAvatar = true,
  avatarName = 'Zora',
  style,
}) => {
  const isUser = type === 'user';
  const isSystem = type === 'system';

  if (isSystem) {
    return (
      <Animated.View
        entering={FadeIn.duration(300)}
        style={[styles.systemContainer, style]}
      >
        <Text variant="caption" color="tertiary" align="center">
          {message}
        </Text>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={isUser ? SlideInRight.duration(300) : SlideInLeft.duration(300)}
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.assistantContainer,
        style,
      ]}
    >
      {!isUser && showAvatar && (
        <View style={styles.avatarContainer}>
          <Avatar name={avatarName} size="small" />
        </View>
      )}

      <View
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.assistantBubble,
        ]}
      >
        {isTyping ? (
          <TypingIndicator />
        ) : (
          <>
            <Text
              variant="bodyMedium"
              color={isUser ? 'inverse' : 'primary'}
              style={styles.messageText}
            >
              {message}
            </Text>
            {timestamp && (
              <Text
                variant="caption"
                color={isUser ? colors.transparent.white50 : 'tertiary'}
                style={styles.timestamp}
              >
                {timestamp}
              </Text>
            )}
          </>
        )}
      </View>

      {isUser && showAvatar && (
        <View style={styles.avatarContainer}>
          <Avatar name="You" size="small" />
        </View>
      )}
    </Animated.View>
  );
};

// Reading Message - for tarot interpretations
interface ReadingMessageProps {
  title?: string;
  interpretation: string;
  cardName?: string;
  style?: ViewStyle;
}

export const ReadingMessage: React.FC<ReadingMessageProps> = ({
  title,
  interpretation,
  cardName,
  style,
}) => {
  return (
    <Animated.View
      entering={FadeIn.duration(500)}
      style={[styles.readingContainer, style]}
    >
      {cardName && (
        <View style={styles.cardNameContainer}>
          <Text variant="labelSmall" color="accent">
            {cardName}
          </Text>
        </View>
      )}
      {title && (
        <Text variant="headingSmall" color="primary" style={styles.readingTitle}>
          {title}
        </Text>
      )}
      <Text variant="mystical" color="secondary" style={styles.interpretation}>
        {interpretation}
      </Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  userContainer: {
    justifyContent: 'flex-end',
  },
  assistantContainer: {
    justifyContent: 'flex-start',
  },
  systemContainer: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing['2xl'],
  },
  avatarContainer: {
    marginTop: 4,
  },
  bubble: {
    maxWidth: dimensions.chatBubbleMaxWidth,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: colors.gold[500],
    borderBottomRightRadius: 4,
    marginRight: spacing.sm,
  },
  assistantBubble: {
    backgroundColor: colors.background.tertiary,
    borderBottomLeftRadius: 4,
    marginLeft: spacing.sm,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  messageText: {
    lineHeight: 22,
  },
  timestamp: {
    marginTop: spacing.xs,
    textAlign: 'right',
  },
  // Reading Message
  readingContainer: {
    marginVertical: spacing.lg,
    marginHorizontal: spacing.lg,
    padding: spacing.xl,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.card,
    borderWidth: 1,
    borderColor: colors.transparent.gold10,
  },
  cardNameContainer: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.transparent.gold10,
    borderRadius: borderRadius.chip,
    marginBottom: spacing.md,
  },
  readingTitle: {
    marginBottom: spacing.md,
  },
  interpretation: {
    lineHeight: 26,
  },
});

export default ChatBubble;
