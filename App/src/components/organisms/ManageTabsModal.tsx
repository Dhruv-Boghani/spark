import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  PanResponder,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { ThemePreference, useTheme } from '../../state/ThemeContext';
import { radii, spacing, tabColorPalette } from '../../theme/tokens';
import { TabConfig } from '../../types/entry';
import { AppButton, AppText, Divider } from '../atoms';
import { QuickAddBar, TabConfigRow } from '../molecules';

export interface ManageTabsModalProps {
  visible: boolean;
  tabs: TabConfig[];
  topInset?: number;
  bottomInset?: number;
  onClose: () => void;
  onAddTab: (label: string) => void;
  onRenameTab: (id: string, label: string) => void;
  onChangeTabColor: (id: string, color: string) => void;
  onToggleTabActive: (id: string, current: boolean) => void;
  onToggleTabCheckbox: (id: string, current: boolean) => void;
  onCommitTabsOrder: (orderedTabs: TabConfig[]) => void;
  onDeleteTab: (id: string) => void;
}

const DEFAULT_ROW_HEIGHT = 104;

/**
 * Organism modal for adding, renaming, coloring, activating, and smooth drag-reordering tabs.
 */
export function ManageTabsModal({
  visible,
  tabs,
  topInset = 0,
  bottomInset = 0,
  onClose,
  onAddTab,
  onRenameTab,
  onChangeTabColor,
  onToggleTabActive,
  onToggleTabCheckbox,
  onCommitTabsOrder,
  onDeleteTab,
}: ManageTabsModalProps) {
  const { colors, preference, setPreference } = useTheme();
  const [openColorTabId, setOpenColorTabId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [localTabs, setLocalTabs] = useState<TabConfig[]>(tabs);

  const dragY = useRef(new Animated.Value(0)).current;
  const draggingIdRef = useRef<string | null>(null);
  const localTabsRef = useRef<TabConfig[]>(tabs);
  const didReorderRef = useRef(false);
  const rowHeightsRef = useRef<Record<string, number>>({});
  const cumulativeOffsetRef = useRef(0);

  useEffect(() => {
    if (!draggingIdRef.current) {
      setLocalTabs(tabs);
      localTabsRef.current = tabs;
    }
  }, [tabs]);

  const activeCount = localTabs.filter(t => t.isActive).length;

  const stopDragging = () => {
    const wasDragging = draggingIdRef.current !== null;
    const shouldCommit = didReorderRef.current;
    const finalOrder = localTabsRef.current;

    draggingIdRef.current = null;
    didReorderRef.current = false;
    cumulativeOffsetRef.current = 0;
    setDraggingId(null);

    dragY.setValue(0);

    if (wasDragging && shouldCommit) {
      onCommitTabsOrder(finalOrder);
    }
  };

  const swapLocal = (fromIndex: number, toIndex: number) => {
    const next = [...localTabsRef.current];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    localTabsRef.current = next;
    didReorderRef.current = true;
    setLocalTabs(next);
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,
      onMoveShouldSetPanResponder: () => draggingIdRef.current !== null,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_, gestureState) => {
        const activeId = draggingIdRef.current;
        if (!activeId) {
          return;
        }

        const effectiveDy = gestureState.dy - cumulativeOffsetRef.current;
        dragY.setValue(effectiveDy);

        const currentTabs = localTabsRef.current;
        const currentIndex = currentTabs.findIndex(t => t.id === activeId);
        if (currentIndex === -1) {
          return;
        }

        if (effectiveDy > 0 && currentIndex < currentTabs.length - 1) {
          const nextTab = currentTabs[currentIndex + 1];
          const nextHeight =
            (rowHeightsRef.current[nextTab.id] ?? DEFAULT_ROW_HEIGHT) +
            spacing.sm;
          if (effectiveDy > nextHeight * 0.5) {
            cumulativeOffsetRef.current += nextHeight;
            dragY.setValue(gestureState.dy - cumulativeOffsetRef.current);
            swapLocal(currentIndex, currentIndex + 1);
          }
        } else if (effectiveDy < 0 && currentIndex > 0) {
          const prevTab = currentTabs[currentIndex - 1];
          const prevHeight =
            (rowHeightsRef.current[prevTab.id] ?? DEFAULT_ROW_HEIGHT) +
            spacing.sm;
          if (effectiveDy < -prevHeight * 0.5) {
            cumulativeOffsetRef.current -= prevHeight;
            dragY.setValue(gestureState.dy - cumulativeOffsetRef.current);
            swapLocal(currentIndex, currentIndex - 1);
          }
        }
      },
      onPanResponderRelease: stopDragging,
      onPanResponderTerminate: stopDragging,
    }),
  ).current;

  const startDragging = (id: string) => {
    setOpenColorTabId(null);
    didReorderRef.current = false;
    cumulativeOffsetRef.current = 0;
    dragY.setValue(0);
    draggingIdRef.current = id;
    setDraggingId(id);
  };

  const handleClose = () => {
    setOpenColorTabId(null);
    stopDragging();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: colors.background,
            paddingTop: topInset + spacing.xl,
            paddingBottom: Math.max(bottomInset, spacing.lg),
          },
        ]}>
        <View style={styles.headerRow}>
          <View style={styles.titleWrap}>
            <AppText variant="title">Customize Tabs</AppText>
            <AppText variant="caption" color="secondary">
              Hold and drag any tab to change order
            </AppText>
          </View>
          <AppButton label="Done" variant="ghost" onPress={handleClose} />
        </View>

        <View
          style={[
            styles.themeRow,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}>
          <AppText variant="label" color="secondary">
            Theme
          </AppText>
          <View style={styles.themePills}>
            {(['system', 'light', 'dark'] as ThemePreference[]).map(mode => {
              const selected = preference === mode;
              const label =
                mode === 'system'
                  ? 'System'
                  : mode === 'light'
                    ? 'Light'
                    : 'Dark';
              return (
                <Pressable
                  key={mode}
                  onPress={() => setPreference(mode)}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  style={[
                    styles.themePill,
                    selected
                      ? {
                          backgroundColor: colors.primarySoft,
                          borderColor: colors.primary,
                        }
                      : {
                          backgroundColor: colors.surfaceAlt,
                          borderColor: colors.border,
                        },
                  ]}>
                  <AppText
                    variant="caption"
                    color={selected ? 'accent' : 'secondary'}>
                    {label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Divider />

        {localTabs.length < tabColorPalette.length ? (
          <QuickAddBar
            placeholder="New tab name (e.g. Books, Fitness)..."
            buttonLabel="Add Tab"
            onAdd={onAddTab}
          />
        ) : (
          <AppText variant="caption" color="muted">
            Maximum {tabColorPalette.length} tabs reached (1 unique color per
            tab).
          </AppText>
        )}

        <ScrollView
          scrollEnabled={draggingId === null}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          {...panResponder.panHandlers}>
          {localTabs.map(item => {
            const isDragging = draggingId === item.id;
            return (
              <Animated.View
                key={item.id}
                onLayout={e => {
                  rowHeightsRef.current[item.id] =
                    e.nativeEvent.layout.height;
                }}
                style={[
                  styles.rowWrap,
                  isDragging && styles.draggingRowWrap,
                  isDragging && { transform: [{ translateY: dragY }] },
                ]}>
                <TabConfigRow
                  label={item.label}
                  color={item.color}
                  usedColors={localTabs
                    .filter(t => t.id !== item.id)
                    .map(t => t.color)}
                  showCheckbox={item.showCheckbox}
                  isBuiltIn={item.isBuiltIn}
                  isActive={item.isActive}
                  canDeactivate={activeCount > 1}
                  isDragging={isDragging}
                  isColorPickerOpen={openColorTabId === item.id}
                  onLongPress={() => startDragging(item.id)}
                  onPressOut={() => {
                    if (
                      draggingIdRef.current === item.id &&
                      !didReorderRef.current
                    ) {
                      setTimeout(() => {
                        if (
                          draggingIdRef.current === item.id &&
                          cumulativeOffsetRef.current === 0
                        ) {
                          stopDragging();
                        }
                      }, 120);
                    }
                  }}
                  onToggleColorPicker={() =>
                    setOpenColorTabId(prev =>
                      prev === item.id ? null : item.id,
                    )
                  }
                  onToggleActive={() =>
                    onToggleTabActive(item.id, item.isActive)
                  }
                  onRename={nextLabel => onRenameTab(item.id, nextLabel)}
                  onChangeColor={nextColor => {
                    onChangeTabColor(item.id, nextColor);
                    setOpenColorTabId(null);
                  }}
                  onToggleCheckbox={() =>
                    onToggleTabCheckbox(item.id, item.showCheckbox)
                  }
                  onDelete={() => onDeleteTab(item.id)}
                />
              </Animated.View>
            );
          })}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
    borderWidth: 1,
    gap: spacing.sm,
  },
  themePills: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  themePill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radii.full,
    borderWidth: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titleWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  listContent: {
    paddingBottom: spacing.xl,
    gap: spacing.sm,
  },
  rowWrap: {
    zIndex: 1,
  },
  draggingRowWrap: {
    zIndex: 100,
    elevation: 10,
  },
});
