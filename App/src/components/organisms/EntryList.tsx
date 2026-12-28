import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { Entry } from '../../types/entry';
import { EmptyState, ListRow } from '../molecules';

export interface EntryListProps {
  items: Entry[];
  showCheckbox?: boolean;
  emptyTitle: string;
  emptySubtitle: string;
  onToggle?: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Organism rendering a scrollable list of entries or an empty state.
 */
export function EntryList({
  items,
  showCheckbox = false,
  emptyTitle,
  emptySubtitle,
  onToggle,
  onDelete,
}: EntryListProps) {
  if (items.length === 0) {
    return <EmptyState title={emptyTitle} subtitle={emptySubtitle} />;
  }

  return (
    <FlatList
      data={items}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.listContent}
      ItemSeparatorComponent={RowSpacer}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => (
        <ListRow
          title={item.title}
          completed={item.isCompleted}
          showCheckbox={showCheckbox}
          onToggle={onToggle ? () => onToggle(item.id) : undefined}
          onDelete={() => onDelete(item.id)}
        />
      )}
    />
  );
}

function RowSpacer() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: spacing.xl,
  },
  separator: {
    height: spacing.sm,
  },
});
