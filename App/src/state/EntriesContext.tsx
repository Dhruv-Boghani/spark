import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { loadEntries, saveEntries } from '../storage/entryStorage';
import { DEFAULT_TABS, loadTabs, saveTabs } from '../storage/tabStorage';
import {
  consumePendingWidgetEntries,
  syncTabsToWidget,
} from '../storage/widgetSync';
import { tabColorPalette } from '../theme/tokens';
import { Entry, EntryCategory, TabConfig } from '../types/entry';

interface EntriesContextValue {
  entries: Entry[];
  tabs: TabConfig[];
  activeTabs: TabConfig[];
  isLoaded: boolean;
  addEntry: (category: EntryCategory, title: string) => void;
  toggleEntry: (id: string) => void;
  deleteEntry: (id: string) => void;
  getEntriesByCategory: (category: EntryCategory) => Entry[];
  addTab: (label: string, showCheckbox?: boolean) => void;
  updateTab: (
    id: string,
    updates: Partial<
      Pick<TabConfig, 'label' | 'showCheckbox' | 'color' | 'isActive'>
    >,
  ) => void;
  reorderTabs: (fromIndex: number, toIndex: number) => void;
  setTabsOrder: (orderedTabs: TabConfig[]) => void;
  deleteTab: (id: string) => void;
}

const EntriesContext = createContext<EntriesContextValue | undefined>(
  undefined,
);

function createUniqueId(prefix = ''): string {
  const raw = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return prefix ? `${prefix}-${raw}` : raw;
}

/**
 * Provides persistent CRUD state for entries and customizable tabs.
 */
export function EntriesProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [tabs, setTabs] = useState<TabConfig[]>(DEFAULT_TABS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      loadEntries(),
      loadTabs(),
      consumePendingWidgetEntries(),
    ]).then(([loadedEntries, loadedTabs, pending]) => {
      if (!active) {
        return;
      }
      setTabs(loadedTabs);
      if (pending.length > 0) {
        const existingIds = new Set(loadedEntries.map(item => item.id));
        const fresh = pending
          .filter(item => !existingIds.has(item.id))
          .reverse();
        setEntries([...fresh, ...loadedEntries]);
      } else {
        setEntries(loadedEntries);
      }
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveEntries(entries);
    }
  }, [entries, isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      saveTabs(tabs);
      syncTabsToWidget(tabs.filter(t => t.isActive));
    }
  }, [tabs, isLoaded]);

  useEffect(() => {
    const handleAppState = (nextState: AppStateStatus) => {
      if (nextState !== 'active') {
        return;
      }
      consumePendingWidgetEntries().then(pending => {
        if (pending.length === 0) {
          return;
        }
        setEntries(prev => {
          const existingIds = new Set(prev.map(item => item.id));
          const fresh = pending
            .filter(item => !existingIds.has(item.id))
            .reverse();
          return fresh.length > 0 ? [...fresh, ...prev] : prev;
        });
      });
    };

    const subscription = AppState.addEventListener('change', handleAppState);
    return () => {
      subscription.remove();
    };
  }, []);

  const addEntry = useCallback((category: EntryCategory, title: string) => {
    const now = Date.now();
    const newEntry: Entry = {
      id: createUniqueId(),
      category,
      title,
      isCompleted: false,
      createdAt: now,
      updatedAt: now,
    };
    setEntries(prev => [newEntry, ...prev]);
  }, []);

  const toggleEntry = useCallback((id: string) => {
    const now = Date.now();
    setEntries(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, isCompleted: !item.isCompleted, updatedAt: now }
          : item,
      ),
    );
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prev => prev.filter(item => item.id !== id));
  }, []);

  const getEntriesByCategory = useCallback(
    (category: EntryCategory) =>
      entries.filter(item => item.category === category),
    [entries],
  );

  const addTab = useCallback((label: string, showCheckbox = true) => {
    const trimmed = label.trim();
    if (!trimmed) {
      return;
    }
    setTabs(prev => {
      const usedColors = new Set(prev.map(t => t.color));
      const availableColor = tabColorPalette.find(c => !usedColors.has(c.hex));
      if (!availableColor) {
        return prev;
      }
      const newTab: TabConfig = {
        id: createUniqueId('tab'),
        label: trimmed,
        subtitle: `Your ${trimmed} list`,
        placeholder: `Add to ${trimmed}...`,
        showCheckbox,
        color: availableColor.hex,
        isBuiltIn: false,
        isActive: true,
      };
      return [...prev, newTab];
    });
  }, []);

  const updateTab = useCallback(
    (
      id: string,
      updates: Partial<
        Pick<TabConfig, 'label' | 'showCheckbox' | 'color' | 'isActive'>
      >,
    ) => {
      setTabs(prev => {
        if (
          updates.color &&
          prev.some(t => t.id !== id && t.color === updates.color)
        ) {
          return prev;
        }
        if (updates.isActive === false) {
          const activeCount = prev.filter(t => t.isActive).length;
          const target = prev.find(t => t.id === id);
          if (target?.isActive && activeCount <= 1) {
            return prev;
          }
        }
        return prev.map(tab => {
          if (tab.id !== id) {
            return tab;
          }
          const nextLabel =
            updates.label !== undefined ? updates.label.trim() : tab.label;
          if (!nextLabel) {
            return tab;
          }
          return {
            ...tab,
            label: nextLabel,
            showCheckbox: updates.showCheckbox ?? tab.showCheckbox,
            color: updates.color ?? tab.color,
            isActive: updates.isActive ?? tab.isActive,
          };
        });
      });
    },
    [],
  );

  const reorderTabs = useCallback((fromIndex: number, toIndex: number) => {
    setTabs(prev => {
      if (
        fromIndex < 0 ||
        toIndex < 0 ||
        fromIndex >= prev.length ||
        toIndex >= prev.length ||
        fromIndex === toIndex
      ) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }, []);

  const setTabsOrder = useCallback((orderedTabs: TabConfig[]) => {
    setTabs(orderedTabs);
  }, []);

  const deleteTab = useCallback((id: string) => {
    setTabs(prev => {
      const target = prev.find(t => t.id === id);
      if (!target || target.isBuiltIn) {
        return prev;
      }
      const remaining = prev.filter(tab => tab.id !== id);
      if (remaining.length === 0) {
        return prev;
      }
      if (!remaining.some(t => t.isActive)) {
        return remaining.map((t, index) =>
          index === 0 ? { ...t, isActive: true } : t,
        );
      }
      return remaining;
    });
  }, []);

  const activeTabs = tabs.filter(tab => tab.isActive);

  return (
    <EntriesContext.Provider
      value={{
        entries,
        tabs,
        activeTabs,
        isLoaded,
        addEntry,
        toggleEntry,
        deleteEntry,
        getEntriesByCategory,
        addTab,
        updateTab,
        reorderTabs,
        setTabsOrder,
        deleteTab,
      }}>
      {children}
    </EntriesContext.Provider>
  );
}

/**
 * Hook to access entry and tab state and actions.
 */
export function useEntries(): EntriesContextValue {
  const ctx = useContext(EntriesContext);
  if (!ctx) {
    throw new Error('useEntries must be used within an EntriesProvider');
  }
  return ctx;
}
