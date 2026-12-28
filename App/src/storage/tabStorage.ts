import AsyncStorage from '@react-native-async-storage/async-storage';
import { tabColorPalette } from '../theme/tokens';
import { TabConfig } from '../types/entry';

const TABS_STORAGE_KEY = '@spark_tabs_v1';

export const DEFAULT_TABS: TabConfig[] = [
  {
    id: 'task',
    label: 'Tasks',
    subtitle: 'Things I need to do today',
    placeholder: 'Add a task for today...',
    showCheckbox: true,
    color: tabColorPalette[0].hex,
    isBuiltIn: true,
    isActive: true,
  },
  {
    id: 'idea',
    label: 'Ideas',
    subtitle: 'Things I want to build or achieve',
    placeholder: 'Capture an idea or goal...',
    showCheckbox: false,
    color: tabColorPalette[3].hex,
    isBuiltIn: true,
    isActive: true,
  },
  {
    id: 'curiosity',
    label: 'Curiosity',
    subtitle: 'Things I want to learn or understand',
    placeholder: 'Save a word, question, or topic...',
    showCheckbox: true,
    color: tabColorPalette[1].hex,
    isBuiltIn: true,
    isActive: true,
  },
  {
    id: 'remember',
    label: 'Remember',
    subtitle: 'Important things to remember',
    placeholder: 'Save something to remember...',
    showCheckbox: false,
    color: tabColorPalette[7].hex,
    isBuiltIn: true,
    isActive: false,
  },
  {
    id: 'reading',
    label: 'Reading',
    subtitle: 'Books, articles, and topics to read',
    placeholder: 'Add something to read...',
    showCheckbox: true,
    color: tabColorPalette[8].hex,
    isBuiltIn: true,
    isActive: false,
  },
  {
    id: 'goals',
    label: 'Goals',
    subtitle: 'Long-term milestones and habits',
    placeholder: 'Add a goal or habit...',
    showCheckbox: true,
    color: tabColorPalette[4].hex,
    isBuiltIn: true,
    isActive: false,
  },
];

const BUILT_IN_IDS = new Set(DEFAULT_TABS.map(t => t.id));

/**
 * Loads customized tabs from AsyncStorage, merging any missing built-in presets.
 */
export async function loadTabs(): Promise<TabConfig[]> {
  try {
    const raw = await AsyncStorage.getItem(TABS_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TABS;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return DEFAULT_TABS;
    }

    const used = new Set<string>();
    const validHexes = new Set(tabColorPalette.map(c => c.hex));
    const loaded: TabConfig[] = (parsed as Partial<TabConfig>[]).map(
      (tab, index) => {
        const id = tab.id ?? `tab-${index}`;
        const chosenColor =
          tab.color && validHexes.has(tab.color) && !used.has(tab.color)
            ? tab.color
            : tabColorPalette.find(c => !used.has(c.hex))?.hex ??
              tabColorPalette[index % tabColorPalette.length].hex;
        used.add(chosenColor);
        return {
          id,
          label: tab.label ?? 'Tab',
          subtitle: tab.subtitle ?? '',
          placeholder: tab.placeholder ?? 'Add an item...',
          showCheckbox: tab.showCheckbox ?? true,
          color: chosenColor,
          isBuiltIn: tab.isBuiltIn ?? BUILT_IN_IDS.has(id),
          isActive: tab.isActive ?? true,
        };
      },
    );

    // Append any newly introduced built-in presets if not yet saved
    const loadedIds = new Set(loaded.map(t => t.id));
    for (const preset of DEFAULT_TABS) {
      if (!loadedIds.has(preset.id)) {
        const available =
          !used.has(preset.color)
            ? preset.color
            : tabColorPalette.find(c => !used.has(c.hex))?.hex ??
              preset.color;
        used.add(available);
        loaded.push({ ...preset, color: available });
      }
    }

    return loaded;
  } catch {
    return DEFAULT_TABS;
  }
}

/**
 * Persists customized tabs to AsyncStorage.
 */
export async function saveTabs(tabs: TabConfig[]): Promise<void> {
  try {
    await AsyncStorage.setItem(TABS_STORAGE_KEY, JSON.stringify(tabs));
  } catch {
    // Ignore write failures silently for MVP.
  }
}
