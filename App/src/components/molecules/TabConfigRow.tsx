import React, { memo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing, tabColorPalette } from '../../theme/tokens';
import {
  AppButton,
  AppInput,
  AppText,
  Checkbox,
  ColorDot,
  IconButton,
} from '../atoms';

export interface TabConfigRowProps {
  label: string;
  color: string;
  usedColors: string[];
  showCheckbox: boolean;
  isBuiltIn: boolean;
  isActive: boolean;
  canDeactivate: boolean;
  isDragging: boolean;
  isColorPickerOpen: boolean;
  onLongPress: () => void;
  onPressOut?: () => void;
  onToggleColorPicker: () => void;
  onToggleActive: () => void;
  onRename: (nextLabel: string) => void;
  onChangeColor: (nextColor: string) => void;
  onToggleCheckbox: () => void;
  onDelete: () => void;
}

/**
 * Molecule representing an editable tab row with long-press drag support, activate/deactivate, color picker, and optional delete.
 */
export const TabConfigRow = memo(({
  label,
  color,
  usedColors,
  showCheckbox,
  isBuiltIn,
  isActive,
  canDeactivate,
  isDragging,
  isColorPickerOpen,
  onLongPress,
  onPressOut,
  onToggleColorPicker,
  onToggleActive,
  onRename,
  onChangeColor,
  onToggleCheckbox,
  onDelete,
}: TabConfigRowProps) => {
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(label);

  const handleSave = () => {
    const trimmed = draft.trim();
    if (trimmed) {
      onRename(trimmed);
    } else {
      setDraft(label);
    }
    setIsEditing(false);
  };

  const toggleDisabled = isActive && !canDeactivate;

  return (
    <Pressable
      onLongPress={onLongPress}
      onPressOut={onPressOut}
      delayLongPress={220}
      style={[
        styles.card,
        { backgroundColor: colors.surface, borderColor: colors.border },
        !isActive && styles.inactiveCard,
        isDragging && styles.draggingCard,
        isDragging && { borderColor: color },
      ]}>
      {isEditing ? (
        <View style={styles.editRow}>
          <AppInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Tab name..."
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />
          <AppButton label="Save" onPress={handleSave} />
        </View>
      ) : (
        <View style={styles.topRow}>
          <ColorDot
            color={color}
            size={14}
            accessibilityLabel={`${label} color`}
          />
          <View style={styles.titleWrap}>
            <AppText variant="heading" color={isActive ? 'primary' : 'muted'}>
              {label}
            </AppText>
          </View>
          <Pressable
            onPress={onToggleColorPicker}
            accessibilityRole="button"
            accessibilityLabel={`Change color for ${label}`}
            style={[
              styles.colorBtn,
              {
                backgroundColor: colors.surfaceAlt,
                borderColor: isColorPickerOpen
                  ? colors.textPrimary
                  : colors.border,
              },
            ]}>
            <ColorDot
              color={color}
              size={12}
              accessibilityLabel={`Current color for ${label}`}
            />
            <AppText variant="caption" color="secondary">
              Color
            </AppText>
          </Pressable>
          <IconButton
            label="Edit"
            onPress={() => {
              setDraft(label);
              setIsEditing(true);
            }}
            accessibilityLabel={`Rename ${label}`}
          />
          {!isBuiltIn ? (
            <IconButton
              label="✕"
              variant="danger"
              onPress={onDelete}
              accessibilityLabel={`Remove ${label}`}
            />
          ) : null}
        </View>
      )}

      {isColorPickerOpen ? (
        <View
          style={[
            styles.paletteGrid,
            { backgroundColor: colors.surfaceAlt },
          ]}>
          {tabColorPalette.map(option => {
            const isSelected = option.hex === color;
            const isTaken = !isSelected && usedColors.includes(option.hex);
            return (
              <ColorDot
                key={option.id}
                color={option.hex}
                selected={isSelected}
                disabled={isTaken}
                onPress={() => {
                  onChangeColor(option.hex);
                  onToggleColorPicker();
                }}
                accessibilityLabel={`Select ${option.name} color for ${label}`}
              />
            );
          })}
        </View>
      ) : null}

      <View style={styles.bottomRow}>
        <View style={styles.optionRow}>
          <Checkbox
            checked={showCheckbox}
            onToggle={onToggleCheckbox}
            accessibilityLabel={`Toggle checkboxes for ${label}`}
          />
          <AppText variant="caption" color="secondary">
            Checkboxes
          </AppText>
        </View>

        <Pressable
          onPress={onToggleActive}
          disabled={toggleDisabled}
          accessibilityRole="button"
          accessibilityLabel={
            isActive ? `Deactivate ${label}` : `Activate ${label}`
          }
          style={[
            styles.statusBtn,
            isActive
              ? {
                  backgroundColor: colors.primarySoft,
                  borderColor: colors.primary,
                }
              : {
                  backgroundColor: colors.surfaceAlt,
                  borderColor: colors.border,
                },
            toggleDisabled && styles.statusDisabled,
          ]}>
          <AppText
            variant="caption"
            color={isActive ? 'accent' : 'secondary'}>
            {isActive ? 'Active' : 'Inactive'}
          </AppText>
        </Pressable>
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  inactiveCard: {
    opacity: 0.78,
  },
  draggingCard: {
    borderWidth: 2,
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    transform: [{ scale: 1.02 }],
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  titleWrap: {
    flex: 1,
  },
  colorBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radii.sm,
    borderWidth: 1,
  },
  paletteGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderRadius: radii.sm,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statusBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  statusDisabled: {
    opacity: 0.5,
  },
});
