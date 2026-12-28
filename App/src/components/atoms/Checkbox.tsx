import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radii } from '../../theme/tokens';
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
  return (
    <Pressable
      onPress={onToggle}
      hitSlop={8}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      accessibilityLabel={accessibilityLabel}
      style={[styles.box, checked && styles.checkedBox]}>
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
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedBox: {
    backgroundColor: colors.success,
    borderColor: colors.success,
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
