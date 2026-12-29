import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing, typography } from '../../theme/tokens';

export interface AppInputProps extends Omit<TextInputProps, 'style'> {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

/**
 * Styled text input atom using dynamic theme tokens.
 */
export function AppInput({
  value,
  onChangeText,
  placeholder,
  ...rest
}: AppInputProps) {
  const { colors } = useTheme();

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textMuted}
      style={[
        styles.input,
        {
          color: colors.textPrimary,
          backgroundColor: colors.surfaceAlt,
          borderColor: colors.border,
        },
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    ...typography.body,
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    flex: 1,
  },
});
