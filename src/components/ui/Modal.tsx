/**
 * Modal Component
 * Premium modal with backdrop blur
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Modal as RNModal,
  Pressable,
  Dimensions,
  ViewStyle,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Text } from './Text';
import { Button } from './Button';
import { colors } from '@/theme/colors';
import { borderRadius, componentSpacing, dimensions, zIndex } from '@/theme/spacing';
import { shadows } from '@/theme/shadows';
import { animations } from '@/theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  showCloseButton?: boolean;
  type?: 'center' | 'bottom';
  style?: ViewStyle;
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  type = 'center',
  style,
}) => {
  const insets = useSafeAreaInsets();
  const backdropOpacity = useSharedValue(0);
  const translateY = useSharedValue(type === 'bottom' ? SCREEN_HEIGHT : 50);
  const scale = useSharedValue(type === 'center' ? 0.9 : 1);

  useEffect(() => {
    if (visible) {
      backdropOpacity.value = withTiming(1, { duration: animations.fadeIn });
      translateY.value = withSpring(0, { damping: 20, stiffness: 300 });
      scale.value = withSpring(1, { damping: 20, stiffness: 300 });
    } else {
      backdropOpacity.value = withTiming(0, { duration: animations.fadeIn });
      translateY.value = withTiming(type === 'bottom' ? SCREEN_HEIGHT : 50, {
        duration: animations.slideUp,
      });
      scale.value = withTiming(0.9, { duration: animations.fadeIn });
    }
  }, [visible]);

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: type === 'center' ? scale.value : 1 },
    ],
  }));

  if (!visible) return null;

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.container}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose}>
            <BlurView intensity={20} tint="dark" style={StyleSheet.absoluteFill} />
          </Pressable>
        </Animated.View>

        <Animated.View
          style={[
            type === 'bottom' ? styles.bottomSheet : styles.centerModal,
            type === 'bottom' && { paddingBottom: insets.bottom + 20 },
            contentStyle,
            style,
          ]}
        >
          {(title || showCloseButton) && (
            <View style={styles.header}>
              {title && (
                <Text variant="headingMedium" color="primary">
                  {title}
                </Text>
              )}
              {showCloseButton && (
                <Pressable onPress={onClose} style={styles.closeButton}>
                  <Text variant="bodyLarge" color="secondary">✕</Text>
                </Pressable>
              )}
            </View>
          )}

          <View style={styles.content}>{children}</View>
        </Animated.View>
      </View>
    </RNModal>
  );
};

// Confirmation Modal
interface ConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  visible,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  destructive = false,
}) => {
  return (
    <Modal visible={visible} onClose={onClose} showCloseButton={false}>
      <View style={styles.confirmContent}>
        <Text variant="headingMedium" color="primary" align="center">
          {title}
        </Text>
        <Text
          variant="bodyMedium"
          color="secondary"
          align="center"
          style={styles.confirmMessage}
        >
          {message}
        </Text>
        <View style={styles.confirmButtons}>
          <Button
            title={cancelText}
            onPress={onClose}
            variant="ghost"
            style={styles.confirmButton}
          />
          <Button
            title={confirmText}
            onPress={onConfirm}
            variant={destructive ? 'secondary' : 'primary'}
            style={styles.confirmButton}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.ui.overlay,
  },
  centerModal: {
    width: '90%',
    maxWidth: dimensions.modalMaxWidth,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.modal,
    overflow: 'hidden',
    ...shadows.xl,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background.secondary,
    borderTopLeftRadius: borderRadius.modal,
    borderTopRightRadius: borderRadius.modal,
    ...shadows.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: componentSpacing.modalPadding,
    borderBottomWidth: 1,
    borderBottomColor: colors.ui.border,
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    backgroundColor: colors.charcoal[700],
  },
  content: {
    padding: componentSpacing.modalPadding,
  },
  confirmContent: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  confirmMessage: {
    marginTop: 12,
    marginBottom: 24,
  },
  confirmButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  confirmButton: {
    flex: 1,
  },
});

export default Modal;
