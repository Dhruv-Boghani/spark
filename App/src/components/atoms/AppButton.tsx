import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing } from '../../theme/tokens';
import { AppText, AppTextColor } from './AppText';

export type AppButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  disabled?: boolean;
}

const textColorMap: Record<AppButtonVariant, AppTextColor> = {
  primary: 'inverse',
  secondary: 'primary',
  ghost: 'accent',
  danger: 'inverse',
};

/**
 * Pressable button atom with semantic theme variants.
 */
export function AppButton({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
}: AppButtonProps) {
  const { colors } = useTheme();

  const bgStyle =
    variant === 'primary'
      ? { backgroundColor: colors.primary }
      : variant === 'secondary'
        ? {
            backgroundColor: colors.surfaceAlt,
            borderWidth: 1,
            borderColor: colors.border,
          }
        : variant === 'danger'
          ? { backgroundColor: colors.danger }
          : styles.ghostBg;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.base,
        bgStyle,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <AppText variant="label" color={textColorMap[variant]}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostBg: {
    backgroundColor: 'transparent',
  },
  pressed: {
    opacity: 0.8,
  },
  disabled: {
    opacity: 0.45,
  },
});
