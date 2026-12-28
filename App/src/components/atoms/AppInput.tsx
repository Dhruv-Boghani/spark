import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { colors, radii, spacing, typography } from '../../theme/tokens';

export interface AppInputProps extends Omit<TextInputProps, 'style'> {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

/**
 * Styled text input atom using theme tokens.
 */
export function AppInput({
  value,
  onChangeText,
  placeholder,
  ...rest
}: AppInputProps) {
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      style={styles.input}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    ...typography.body,
    color: colors.textPrimary,
    backgroundColor: colors.surfaceAlt,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    flex: 1,
  },
});
