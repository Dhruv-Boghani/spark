import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { typography, TypographyVariant } from '../../theme/tokens';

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

/**
 * Base text atom using centralized typography and dynamic theme colors.
 */
export function AppText({
  variant = 'body',
  color = 'primary',
  strikethrough = false,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors } = useTheme();

  const colorMap: Record<AppTextColor, string> = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    inverse: colors.textInverse,
    accent: colors.primary,
    danger: colors.danger,
  };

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
