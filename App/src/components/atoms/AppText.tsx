import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { colors, typography, TypographyVariant } from '../../theme/tokens';

export type AppTextColor =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'inverse'
  | 'accent'
  | 'danger';

export interface AppTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: AppTextColor;
  strikethrough?: boolean;
  children: React.ReactNode;
}

const colorMap: Record<AppTextColor, string> = {
  primary: colors.textPrimary,
  secondary: colors.textSecondary,
  muted: colors.textMuted,
  inverse: colors.textInverse,
  accent: colors.primary,
  danger: colors.danger,
};

/**
 * Base text atom using centralized typography and color tokens.
 */
export function AppText({
  variant = 'body',
  color = 'primary',
  strikethrough = false,
  style,
  children,
  ...rest
}: AppTextProps) {
  return (
    <Text
      style={[
        typography[variant],
        { color: colorMap[color] },
        strikethrough && styles.strikethrough,
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  strikethrough: {
    textDecorationLine: 'line-through',
  },
});
