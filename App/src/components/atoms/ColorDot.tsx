import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii } from '../../theme/tokens';

export interface ColorDotProps {
  color: string;
  selected?: boolean;
  disabled?: boolean;
  size?: number;
  onPress?: () => void;
  accessibilityLabel: string;
}

/**
 * Pure circular color swatch atom.
 */
export function ColorDot({
  color,
  selected = false,
  disabled = false,
  size = 24,
  onPress,
  accessibilityLabel,
}: ColorDotProps) {
  const { colors } = useTheme();

  const dotStyle = {
    width: size,
    height: size,
    borderRadius: radii.full,
    backgroundColor: color,
  };

  if (!onPress) {
    return <View style={dotStyle} accessibilityLabel={accessibilityLabel} />;
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.ring,
        selected && { borderColor: colors.textPrimary },
        disabled && styles.disabledRing,
      ]}>
      <View style={dotStyle} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ring: {
    padding: 3,
    borderRadius: radii.full,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  disabledRing: {
    opacity: 0.22,
  },
});
