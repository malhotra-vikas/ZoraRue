/**
 * Voice Screen
 * Voice-first conversation with Zora
 */

import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Pressable, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  withSpring,
  Easing,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

import {
  Text,
  Button,
  Avatar,
  VoiceWaveform,
  VoicePulse,
  GlowBackground,
  Header,
} from '@/components/ui';
import { useAppStore } from '@/store';
import { colors } from '@/theme/colors';
import { spacing, borderRadius } from '@/theme/spacing';
import { HomeStackParamList } from '@/navigation/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Voice'>;

type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

export const VoiceScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { selectedReader, setVoiceMode, setSpeaking, setListening } = useAppStore();

  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [conversationCount, setConversationCount] = useState(0);

  const pulseScale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    setVoiceMode(true);
    return () => setVoiceMode(false);
  }, []);

  useEffect(() => {
    if (voiceState === 'listening') {
      pulseScale.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 500, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 500, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
      glowOpacity.value = withTiming(0.6, { duration: 300 });
      setListening(true);
    } else if (voiceState === 'speaking') {
      pulseScale.value = withTiming(1, { duration: 200 });
      glowOpacity.value = withRepeat(
        withSequence(
          withTiming(0.8, { duration: 300 }),
          withTiming(0.4, { duration: 300 })
        ),
        -1,
        true
      );
      setSpeaking(true);
      setListening(false);
    } else {
      pulseScale.value = withSpring(1, { damping: 15 });
      glowOpacity.value = withTiming(0.3, { duration: 300 });
      setSpeaking(false);
      setListening(false);
    }
  }, [voiceState]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const startListening = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setVoiceState('listening');
    setTranscript('');

    // Simulate listening for 3-5 seconds
    setTimeout(() => {
      const sampleTranscripts = [
        "I've been feeling anxious about a decision I need to make...",
        "Can you tell me more about my daily card?",
        "I'm not sure what path to take in my career.",
        "I need some guidance about a relationship.",
      ];
      setTranscript(sampleTranscripts[Math.floor(Math.random() * sampleTranscripts.length)]);
      setVoiceState('processing');
      processResponse();
    }, 3000 + Math.random() * 2000);
  };

  const stopListening = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (voiceState === 'listening') {
      setVoiceState('processing');
      processResponse();
    }
  };

  const processResponse = () => {
    setTimeout(() => {
      const responses = [
        "I hear the weight in your words. The path forward often becomes clearer when we acknowledge our fears. Take a breath with me, and let's explore what your heart already knows...",
        "Your energy tells me this decision has been on your mind for some time. Remember, the cards don't predict your future—they illuminate possibilities. Trust your intuition.",
        "Change can be unsettling, but it's also where growth lives. What if instead of fearing the unknown, you embraced the opportunity it presents?",
        "I sense there's more beneath the surface. Would you like to draw a card together to gain deeper insight into this situation?",
      ];
      setResponse(responses[Math.floor(Math.random() * responses.length)]);
      setVoiceState('speaking');
      setConversationCount((prev) => prev + 1);

      // Simulate speaking duration
      setTimeout(() => {
        setVoiceState('idle');
      }, 5000 + Math.random() * 3000);
    }, 1500);
  };

  const getStatusText = () => {
    switch (voiceState) {
      case 'listening':
        return 'Listening...';
      case 'processing':
        return 'Understanding...';
      case 'speaking':
        return `${selectedReader?.name || 'Zora'} is speaking`;
      default:
        return 'Tap to speak';
    }
  };

  return (
    <GlowBackground variant="mystical" animated>
      <Header
        leftAction={{
          icon: '←',
          onPress: () => navigation.goBack(),
        }}
        rightAction={{
          icon: '💬',
          onPress: () => navigation.navigate('Chat', {}),
        }}
        transparent
      />

      <View style={styles.container}>
        {/* Reader Avatar Section */}
        <View style={styles.avatarSection}>
          <Animated.View style={[styles.avatarGlow, glowStyle]} />
          <Avatar
            name={selectedReader?.name || 'Zora'}
            size="xlarge"
            status={voiceState === 'speaking' ? 'speaking' : voiceState === 'listening' ? 'online' : 'offline'}
            showStatus
          />
          <Text variant="headingMedium" color="primary" style={styles.readerName}>
            {selectedReader?.name || 'Zora Rue'}
          </Text>
          <Text variant="bodySmall" color="tertiary">
            {selectedReader?.specialty || 'Intuitive Guidance'}
          </Text>
        </View>

        {/* Conversation Display */}
        <View style={styles.conversationSection}>
          {transcript && (
            <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.transcriptContainer}>
              <Text variant="labelSmall" color="tertiary">You said:</Text>
              <Text variant="bodyMedium" color="secondary" style={styles.transcriptText}>
                "{transcript}"
              </Text>
            </Animated.View>
          )}

          {voiceState === 'speaking' && response && (
            <Animated.View entering={FadeIn} style={styles.responseContainer}>
              <View style={styles.waveformContainer}>
                <VoiceWaveform isActive isSpeaking barCount={7} />
              </View>
              <Text variant="mystical" color="primary" align="center" style={styles.responseText}>
                {response}
              </Text>
            </Animated.View>
          )}
        </View>

        {/* Voice Control Section */}
        <View style={styles.controlSection}>
          <Text variant="labelMedium" color="secondary" style={styles.statusText}>
            {getStatusText()}
          </Text>

          <Pressable
            onPressIn={startListening}
            onPressOut={stopListening}
            disabled={voiceState === 'processing' || voiceState === 'speaking'}
          >
            <Animated.View style={[styles.micButton, pulseStyle]}>
              {voiceState === 'listening' ? (
                <VoicePulse isActive size={80} color={colors.gold[400]} />
              ) : (
                <View style={styles.micIcon}>
                  <Text variant="displaySmall" color={colors.gold[400]}>
                    🎤
                  </Text>
                </View>
              )}
            </Animated.View>
          </Pressable>

          <Text variant="caption" color="tertiary" style={styles.hint}>
            Hold to speak, release when done
          </Text>

          {conversationCount > 0 && (
            <View style={styles.conversationInfo}>
              <Text variant="caption" color="tertiary">
                {conversationCount} exchange{conversationCount > 1 ? 's' : ''} today
              </Text>
            </View>
          )}
        </View>
      </View>
    </GlowBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing['2xl'],
  },
  avatarSection: {
    alignItems: 'center',
    paddingTop: spacing['2xl'],
  },
  avatarGlow: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.gold[400],
    top: spacing['2xl'] - 10,
  },
  readerName: {
    marginTop: spacing.lg,
  },
  conversationSection: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing['2xl'],
  },
  transcriptContainer: {
    backgroundColor: colors.background.secondary,
    padding: spacing.lg,
    borderRadius: borderRadius.card,
    marginBottom: spacing.lg,
  },
  transcriptText: {
    marginTop: spacing.sm,
    fontStyle: 'italic',
  },
  responseContainer: {
    alignItems: 'center',
  },
  waveformContainer: {
    marginBottom: spacing.lg,
  },
  responseText: {
    lineHeight: 28,
  },
  controlSection: {
    alignItems: 'center',
    paddingBottom: spacing['4xl'],
  },
  statusText: {
    marginBottom: spacing.xl,
  },
  micButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.gold[400],
  },
  micIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  hint: {
    marginTop: spacing.lg,
  },
  conversationInfo: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.transparent.gold10,
    borderRadius: borderRadius.chip,
  },
});

export default VoiceScreen;
