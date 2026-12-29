import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing } from '../../theme/tokens';
import { AppText, Checkbox, IconButton } from '../atoms';

export interface ListRowProps {
  title: string;
  completed?: boolean;
  showCheckbox?: boolean;
  onToggle?: () => void;
  onDelete: () => void;
}

/**
 * Molecule representing a single list row with optional completion toggle and delete action.
 */
export function ListRow({
  title,
  completed = false,
  showCheckbox = false,
  onToggle,
  onDelete,
}: ListRowProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}>
      {showCheckbox && onToggle ? (
        <Checkbox
          checked={completed}
          onToggle={onToggle}
          accessibilityLabel={`Mark ${title} as ${completed ? 'incomplete' : 'complete'}`}
        />
      ) : null}
      <View style={styles.textWrap}>
        <AppText
          variant="body"
          color={completed ? 'muted' : 'primary'}
          strikethrough={completed}>
          {title}
        </AppText>
      </View>
      <IconButton
        label="✕"
        variant="danger"
        onPress={onDelete}
        accessibilityLabel={`Delete ${title}`}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radii.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  textWrap: {
    flex: 1,
  },
});
