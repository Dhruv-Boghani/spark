import React, { useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ManageTabsModal, TabBar } from './src/components/organisms';
import { CategorySectionScreen } from './src/screens/CategorySectionScreen';
import { EntriesProvider, useEntries } from './src/state/EntriesContext';
import { ThemeProvider, useTheme } from './src/state/ThemeContext';

function AppShell() {
  const insets = useSafeAreaInsets();
  const { colors, resolvedTheme } = useTheme();
  const { tabs, activeTabs, addTab, updateTab, setTabsOrder, deleteTab } =
    useEntries();
  const [activeTabId, setActiveTabId] = useState<string>(
    activeTabs[0]?.id ?? 'task',
  );
  const [settingsOpen, setSettingsOpen] = useState(false);

  const currentTab =
    activeTabs.find(tab => tab.id === activeTabId) ?? activeTabs[0];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, paddingTop: insets.top },
      ]}>
      <StatusBar
        barStyle={resolvedTheme === 'dark' ? 'light-content' : 'dark-content'}
      />
      <View style={styles.screenWrap}>
        {currentTab ? (
          <CategorySectionScreen
            category={currentTab.id}
            title={currentTab.label}
            subtitle={currentTab.subtitle}
            placeholder={currentTab.placeholder}
            emptyTitle={`No items in ${currentTab.label}`}
            emptySubtitle={`Add something to ${currentTab.label} using the bar above.`}
            showCheckbox={currentTab.showCheckbox}
            accentColor={currentTab.color}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        ) : null}
      </View>

      <TabBar
        tabs={activeTabs}
        activeTab={currentTab?.id ?? ''}
        onSelect={setActiveTabId}
        bottomInset={insets.bottom}
      />

      <ManageTabsModal
        visible={settingsOpen}
        tabs={tabs}
        topInset={insets.top}
        bottomInset={insets.bottom}
        onClose={() => setSettingsOpen(false)}
        onAddTab={label => addTab(label, true)}
        onRenameTab={(id, label) => updateTab(id, { label })}
        onChangeTabColor={(id, color) => updateTab(id, { color })}
        onToggleTabActive={(id, current) => {
          updateTab(id, { isActive: !current });
          if (current && id === currentTab?.id) {
            const next = activeTabs.find(t => t.id !== id);
            if (next) {
              setActiveTabId(next.id);
            }
          }
        }}
        onToggleTabCheckbox={(id, current) =>
          updateTab(id, { showCheckbox: !current })
        }
        onCommitTabsOrder={setTabsOrder}
        onDeleteTab={id => {
          deleteTab(id);
          if (id === currentTab?.id) {
            const next = activeTabs.find(t => t.id !== id);
            if (next) {
              setActiveTabId(next.id);
            }
          }
        }}
      />
    </View>
  );
}

/**
 * Root application component wrapping theme, state, and safe-area layout.
 */
function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <EntriesProvider>
          <AppShell />
        </EntriesProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  screenWrap: {
    flex: 1,
  },
});

export default App;
