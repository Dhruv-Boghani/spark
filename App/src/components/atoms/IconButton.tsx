import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing } from '../../theme/tokens';
import { AppText, AppTextColor } from './AppText';

export interface IconButtonProps {
  label: string;
  onPress: () => void;
  accessibilityLabel: string;
  variant?: 'default' | 'danger';
  size?: 'md' | 'lg';
}

const textColorMap: Record<'default' | 'danger', AppTextColor> = {
  default: 'secondary',
  danger: 'danger',
};

/**
 * Compact icon/symbol button atom for secondary row actions.
 */
export function IconButton({
  label,
  onPress,
  accessibilityLabel,
  variant = 'default',
  size = 'md',
}: IconButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.button,
        variant === 'danger' && { backgroundColor: colors.dangerSoft },
        pressed && styles.pressed,
      ]}>
      <AppText
        variant={size === 'lg' ? 'title' : 'label'}
        color={textColorMap[variant]}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
});
