/**
 * Chat Screen
 * Text-based conversation with Zora
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp, NativeStackScreenProps } from '@react-navigation/native-stack';
import Animated, { FadeIn } from 'react-native-reanimated';

import {
  Text,
  Header,
  Avatar,
  ChatInput,
  SuggestionChips,
  TypingIndicator,
} from '@/components/ui';
import { ChatBubble, ReadingMessage } from '@/components/chat';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing } from '@/theme/spacing';
import { HomeStackParamList } from '@/navigation/types';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Chat'>;
type RouteProp = NativeStackScreenProps<HomeStackParamList, 'Chat'>['route'];

interface Message {
  id: string;
  type: 'user' | 'assistant' | 'system' | 'reading';
  content: string;
  timestamp: string;
  cardName?: string;
}

const initialSuggestions = [
  'What does my daily card mean?',
  'Tell me about my week ahead',
  'I need guidance on a decision',
  'Help me understand my feelings',
];

export const ChatScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp>();
  const { selectedReader, dailyCard } = useAppStore();

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const flatListRef = useRef<FlatList>(null);

  // Initial greeting
  useEffect(() => {
    const greeting: Message = {
      id: '1',
      type: 'assistant',
      content: `Hello, I'm ${selectedReader?.name || 'Zora'}. I'm here to listen and guide you. What's on your mind today?`,
      timestamp: formatTime(new Date()),
    };
    setMessages([greeting]);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const sendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setShowSuggestions(false);
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I sense there's something weighing on your heart. The cards often reveal what we already know deep inside. Let me draw some insight for you...",
        "Your question resonates with the energy I'm feeling. The universe has a way of guiding us when we're ready to listen.",
        "I understand. These feelings are valid and important. Let's explore what the cards might reveal about your path forward.",
        "The energy around this situation is complex but not without hope. Would you like me to do a quick reading to gain more clarity?",
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: formatTime(new Date()),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, assistantMessage]);
    }, 2000 + Math.random() * 1500);
  };

  const handleSuggestion = (suggestion: string) => {
    setInputValue(suggestion);
    setShowSuggestions(false);
  };

  const handleVoice = () => {
    navigation.navigate('Voice', { readerId: selectedReader?.id });
  };

  const renderMessage = ({ item }: { item: Message }) => {
    if (item.type === 'reading') {
      return (
        <ReadingMessage
          title="Your Reading"
          interpretation={item.content}
          cardName={item.cardName}
        />
      );
    }

    return (
      <ChatBubble
        message={item.content}
        type={item.type}
        timestamp={item.timestamp}
        showAvatar={item.type === 'assistant'}
        avatarName={selectedReader?.name || 'Zora'}
      />
    );
  };

  return (
    <View style={styles.container}>
      <Header
        title={selectedReader?.name || 'Zora Rue'}
        subtitle="Online"
        leftAction={{
          icon: '←',
          onPress: () => navigation.goBack(),
        }}
        rightAction={{
          icon: '⋮',
          onPress: () => {},
        }}
      />

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListFooterComponent={
            isTyping ? (
              <View style={styles.typingContainer}>
                <Avatar name={selectedReader?.name || 'Zora'} size="small" />
                <View style={styles.typingBubble}>
                  <TypingIndicator />
                </View>
              </View>
            ) : null
          }
        />

        {showSuggestions && messages.length <= 1 && (
          <Animated.View entering={FadeIn.delay(500)} style={styles.suggestionsContainer}>
            <Text variant="labelSmall" color="tertiary" style={styles.suggestionsLabel}>
              Suggested topics
            </Text>
            <SuggestionChips
              suggestions={initialSuggestions}
              onSelect={handleSuggestion}
            />
          </Animated.View>
        )}

        <ChatInput
          value={inputValue}
          onChangeText={setInputValue}
          onSend={sendMessage}
          onVoice={handleVoice}
          placeholder="Share what's on your mind..."
        />
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  keyboardAvoid: {
    flex: 1,
  },
  messageList: {
    paddingVertical: spacing.lg,
    flexGrow: 1,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  typingBubble: {
    backgroundColor: colors.background.tertiary,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    marginLeft: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  suggestionsContainer: {
    paddingBottom: spacing.md,
  },
  suggestionsLabel: {
    paddingHorizontal: spacing['2xl'],
    marginBottom: spacing.sm,
  },
});

export default ChatScreen;
