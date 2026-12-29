import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { radii, spacing } from '../../theme/tokens';
import { EntryCategory, TabConfig } from '../../types/entry';
import { AppText } from '../atoms';

export interface TabBarProps {
  tabs: TabConfig[];
  activeTab: EntryCategory;
  onSelect: (tabId: EntryCategory) => void;
  bottomInset?: number;
}

/**
 * Organism providing bottom navigation across customizable app tabs.
 */
export function TabBar({
  tabs,
  activeTab,
  onSelect,
  bottomInset = 0,
}: TabBarProps) {
  const { colors } = useTheme();
  const isScrollable = tabs.length > 3;

  const tabItems = tabs.map(tab => {
    const isActive = tab.id === activeTab;
    return (
      <Pressable
        key={tab.id}
        onPress={() => onSelect(tab.id)}
        accessibilityRole="tab"
        accessibilityState={{ selected: isActive }}
        style={[
          styles.tab,
          isScrollable ? styles.scrollableTab : styles.equalTab,
          isActive && { backgroundColor: `${tab.color}18` },
        ]}>
        <AppText
          variant="label"
          numberOfLines={1}
          style={isActive ? { color: tab.color } : undefined}
          color={isActive ? 'accent' : 'secondary'}>
          {tab.label}
        </AppText>
      </Pressable>
    );
  });

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingBottom:
            bottomInset > 0 ? bottomInset + spacing.sm : spacing.lg,
        },
      ]}>
      {isScrollable ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {tabItems}
        </ScrollView>
      ) : (
        <View style={styles.rowContent}>{tabItems}</View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  rowContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  scrollContent: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  tab: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
  },
  equalTab: {
    flex: 1,
  },
  scrollableTab: {
    minWidth: 96,
  },
});
