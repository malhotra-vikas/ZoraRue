/**
 * Input Component
 * Text input with premium styling
 */

import React, { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
  ViewStyle,
  Pressable,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

import { Text } from './Text';
import { colors } from '@/theme/colors';
import { borderRadius, componentSpacing } from '@/theme/spacing';
import { textStyles } from '@/theme/typography';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const borderOpacity = useSharedValue(0);

  const handleFocus = (e: any) => {
    setIsFocused(true);
    borderOpacity.value = withTiming(1, { duration: 150 });
    onFocus?.(e);
  };

  const handleBlur = (e: any) => {
    setIsFocused(false);
    borderOpacity.value = withTiming(0, { duration: 150 });
    onBlur?.(e);
  };

  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: error
      ? colors.semantic.error
      : isFocused
      ? colors.gold[400]
      : colors.ui.border,
  }));

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text variant="labelMedium" color="secondary" style={styles.label}>
          {label}
        </Text>
      )}

      <Animated.View style={[styles.inputContainer, animatedBorderStyle]}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}

        <TextInput
          style={[
            styles.input,
            textStyles.bodyMedium,
            { color: colors.text.primary },
            leftIcon && styles.inputWithLeftIcon,
            rightIcon && styles.inputWithRightIcon,
            inputStyle,
          ]}
          placeholderTextColor={colors.text.tertiary}
          selectionColor={colors.gold[400]}
          cursorColor={colors.gold[400]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />

        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </Animated.View>

      {(error || hint) && (
        <Text
          variant="caption"
          color={error ? colors.semantic.error : 'tertiary'}
          style={styles.helperText}
        >
          {error || hint}
        </Text>
      )}
    </View>
  );
};

// Chat Input Component
interface ChatInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onVoice?: () => void;
  placeholder?: string;
  disabled?: boolean;
  style?: ViewStyle;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  value,
  onChangeText,
  onSend,
  onVoice,
  placeholder = 'Type a message...',
  disabled = false,
  style,
}) => {
  const hasText = value.trim().length > 0;

  return (
    <View style={[styles.chatInputContainer, style]}>
      <View style={styles.chatInputWrapper}>
        <TextInput
          style={[styles.chatInput, textStyles.bodyMedium, { color: colors.text.primary }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.text.tertiary}
          multiline
          maxLength={500}
          editable={!disabled}
          selectionColor={colors.gold[400]}
        />

        <View style={styles.chatInputActions}>
          {onVoice && !hasText && (
            <Pressable
              onPress={onVoice}
              style={styles.voiceButton}
              disabled={disabled}
            >
              <Text variant="bodyLarge" color={colors.gold[400]}>🎤</Text>
            </Pressable>
          )}

          {hasText && (
            <Pressable
              onPress={onSend}
              style={[styles.sendButton, disabled && styles.sendButtonDisabled]}
              disabled={disabled}
            >
              <Text variant="bodyLarge" color={colors.text.inverse}>↑</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  label: {
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.input,
    borderWidth: 1,
    borderColor: colors.ui.border,
  },
  input: {
    flex: 1,
    paddingVertical: componentSpacing.inputPaddingVertical,
    paddingHorizontal: componentSpacing.inputPaddingHorizontal,
    minHeight: 48,
  },
  inputWithLeftIcon: {
    paddingLeft: 8,
  },
  inputWithRightIcon: {
    paddingRight: 8,
  },
  leftIcon: {
    paddingLeft: 12,
  },
  rightIcon: {
    paddingRight: 12,
  },
  helperText: {
    marginTop: 6,
    marginLeft: 4,
  },
  // Chat Input Styles
  chatInputContainer: {
    padding: 12,
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: colors.ui.border,
  },
  chatInputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.background.secondary,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 48,
    maxHeight: 120,
  },
  chatInput: {
    flex: 1,
    paddingTop: 8,
    paddingBottom: 8,
    maxHeight: 100,
  },
  chatInputActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8,
  },
  voiceButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.gold[400],
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.charcoal[600],
  },
});

export default Input;
