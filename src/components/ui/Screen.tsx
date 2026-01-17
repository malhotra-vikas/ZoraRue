/**
 * Screen Component
 * Base screen wrapper with safe area handling
 */

import React from 'react';
import { View, StyleSheet, ScrollView, ViewStyle, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { GlowBackground } from './GlowBackground';
import { colors } from '@/theme/colors';
import { componentSpacing } from '@/theme/spacing';

interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  glow?: boolean;
  glowVariant?: 'default' | 'mystical' | 'candlelight' | 'subtle';
  padding?: boolean;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
}

export const Screen: React.FC<ScreenProps> = ({
  children,
  scroll = false,
  edges = ['top', 'bottom'],
  glow = false,
  glowVariant = 'subtle',
  padding = true,
  style,
  contentStyle,
}) => {
  const insets = useSafeAreaInsets();

  const safePadding = {
    paddingTop: edges.includes('top') ? insets.top : 0,
    paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
    paddingLeft: edges.includes('left') ? insets.left : 0,
    paddingRight: edges.includes('right') ? insets.right : 0,
  };

  const content = (
    <View
      style={[
        styles.content,
        padding && styles.contentPadding,
        contentStyle,
      ]}
    >
      {children}
    </View>
  );

  const Container = glow ? GlowBackground : View;
  const containerProps = glow ? { variant: glowVariant, animated: true } : {};

  if (scroll) {
    return (
      <Container
        {...containerProps}
        style={[styles.container, safePadding, style]}
      >
        <StatusBar barStyle="light-content" backgroundColor={colors.background.primary} />
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {content}
        </ScrollView>
      </Container>
    );
  }

  return (
    <Container
      {...containerProps}
      style={[styles.container, safePadding, style]}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.background.primary} />
      {content}
    </Container>
  );
};

// KeyboardAware Screen for inputs
interface KeyboardScreenProps extends ScreenProps {
  keyboardOffset?: number;
}

export const KeyboardScreen: React.FC<KeyboardScreenProps> = ({
  children,
  keyboardOffset = 0,
  ...props
}) => {
  return (
    <Screen {...props} scroll>
      {children}
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    flex: 1,
  },
  contentPadding: {
    paddingHorizontal: componentSpacing.screenHorizontal,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
});

export default Screen;
