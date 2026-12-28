import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { AppButton, AppInput } from '../atoms';

export interface QuickAddBarProps {
  placeholder: string;
  buttonLabel?: string;
  onAdd: (text: string) => void;
}

/**
 * Molecule combining an input field and submit button for quick item entry.
 */
export function QuickAddBar({
  placeholder,
  buttonLabel = 'Add',
  onAdd,
}: QuickAddBarProps) {
  const [text, setText] = useState('');

  const trimmed = text.trim();

  const handleSubmit = () => {
    if (!trimmed) {
      return;
    }
    onAdd(trimmed);
    setText('');
  };

  return (
    <View style={styles.container}>
      <AppInput
        value={text}
        onChangeText={setText}
        placeholder={placeholder}
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
      />
      <AppButton
        label={buttonLabel}
        onPress={handleSubmit}
        disabled={!trimmed}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
