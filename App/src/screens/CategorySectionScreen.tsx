import React from 'react';
import { IconButton } from '../components/atoms';
import { QuickAddBar } from '../components/molecules';
import { EntryList, Header } from '../components/organisms';
import { SectionScreenTemplate } from '../components/templates';
import { useEntries } from '../state/EntriesContext';
import { EntryCategory } from '../types/entry';

interface CategorySectionScreenProps {
  category: EntryCategory;
  title: string;
  subtitle: string;
  placeholder: string;
  emptyTitle: string;
  emptySubtitle: string;
  showCheckbox: boolean;
  accentColor?: string;
  onOpenSettings?: () => void;
}

/**
 * Shared screen implementation wiring a category section to EntriesContext.
 */
export function CategorySectionScreen({
  category,
  title,
  subtitle,
  placeholder,
  emptyTitle,
  emptySubtitle,
  showCheckbox,
  accentColor,
  onOpenSettings,
}: CategorySectionScreenProps) {
  const { getEntriesByCategory, addEntry, toggleEntry, deleteEntry } =
    useEntries();
  const items = getEntriesByCategory(category);

  return (
    <SectionScreenTemplate
      header={
        <Header
          title={title}
          subtitle={subtitle}
          count={items.length}
          accentColor={accentColor}
          rightAction={
            onOpenSettings ? (
              <IconButton
                label="☰"
                size="lg"
                onPress={onOpenSettings}
                accessibilityLabel="Customize tabs"
              />
            ) : undefined
          }
        />
      }
      inputBar={
        <QuickAddBar
          placeholder={placeholder}
          onAdd={text => addEntry(category, text)}
        />
      }
      content={
        <EntryList
          items={items}
          showCheckbox={showCheckbox}
          emptyTitle={emptyTitle}
          emptySubtitle={emptySubtitle}
          onToggle={showCheckbox ? toggleEntry : undefined}
          onDelete={deleteEntry}
        />
      }
    />
  );
}
