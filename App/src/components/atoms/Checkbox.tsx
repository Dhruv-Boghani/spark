import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii } from '../../theme/tokens';
import { AppText } from './AppText';

export interface CheckboxProps {
  checked: boolean;
  onToggle: () => void;
  accessibilityLabel?: string;
}

/**
 * Pure toggleable checkbox atom.
 */
export function Checkbox({
  checked,
  onToggle,
  accessibilityLabel = 'Toggle item',
}: CheckboxProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onToggle}
      hitSlop={8}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.box,
        { borderColor: colors.border, backgroundColor: colors.surface },
        checked && {
          backgroundColor: colors.success,
          borderColor: colors.success,
        },
      ]}>
      {checked ? (
        <View style={styles.markWrap}>
          <AppText variant="caption" color="inverse" style={styles.checkmark}>
            ✓
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: 22,
    height: 22,
    borderRadius: radii.sm,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    fontWeight: '700',
    lineHeight: 16,
  },
});
