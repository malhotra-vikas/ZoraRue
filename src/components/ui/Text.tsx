/**
 * Custom Text Component with theme integration
 */

import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { colors } from '@/theme/colors';
import { textStyles, TextStyleKey } from '@/theme/typography';

interface TextProps extends RNTextProps {
  variant?: TextStyleKey;
  color?: keyof typeof colors.text | string;
  align?: 'left' | 'center' | 'right';
  children: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  variant = 'bodyMedium',
  color = 'primary',
  align = 'left',
  style,
  children,
  ...props
}) => {
  const textColor = color in colors.text
    ? colors.text[color as keyof typeof colors.text]
    : color;

  return (
    <RNText
      style={[
        textStyles[variant],
        { color: textColor, textAlign: align },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

export default Text;
