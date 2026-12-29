import { NativeModules, Platform } from 'react-native';
import { Entry, TabConfig } from '../types/entry';

interface WidgetSyncNativeModule {
  consumePendingEntries: () => Promise<string>;
  syncTabs?: (tabsJson: string) => void;
  syncTheme?: (themeMode: string) => void;
}

const widgetSyncModule = NativeModules.WidgetSync as
  | WidgetSyncNativeModule
  | undefined;

/**
 * Reads and clears entries captured via the Android home screen widget.
 */
export async function consumePendingWidgetEntries(): Promise<Entry[]> {
  if (Platform.OS !== 'android' || !widgetSyncModule) {
    return [];
  }

  try {
    const raw = await widgetSyncModule.consumePendingEntries();
    if (!raw || raw === '[]') {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return (parsed as Entry[]).filter(
      item =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.category === 'string' &&
        item.category.length > 0,
    );
  } catch {
    return [];
  }
}

/**
 * Syncs customized tab names and colors to the Android home screen widget.
 */
export function syncTabsToWidget(tabs: TabConfig[]): void {
  if (Platform.OS !== 'android' || !widgetSyncModule?.syncTabs) {
    return;
  }

  try {
    const payload = tabs.map(tab => ({
      id: tab.id,
      label: tab.label,
      color: tab.color,
    }));
    widgetSyncModule.syncTabs(JSON.stringify(payload));
  } catch {
    // Ignore sync errors silently.
  }
}

/**
 * Syncs theme preference ('system' | 'light' | 'dark') to the Android home screen widget.
 */
export function syncThemeToWidget(
  themeMode: 'system' | 'light' | 'dark',
): void {
  if (Platform.OS !== 'android' || !widgetSyncModule?.syncTheme) {
    return;
  }

  try {
    widgetSyncModule.syncTheme(themeMode);
  } catch {
    // Ignore sync errors silently.
  }
}
