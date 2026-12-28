import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { AppText, Divider } from '../atoms';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  count?: number;
  accentColor?: string;
  rightAction?: React.ReactNode;
}

/**
 * Organism for section screen headers with optional item count and right action.
 */
export function Header({
  title,
  subtitle,
  count,
  accentColor,
  rightAction,
}: HeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <View style={styles.titles}>
          <AppText
            variant="title"
            style={accentColor ? { color: accentColor } : undefined}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="caption" color="secondary">
              {subtitle}
            </AppText>
          ) : null}
        </View>
        <View style={styles.rightWrap}>
          {typeof count === 'number' ? (
            <AppText variant="label" color="muted">
              {count}
            </AppText>
          ) : null}
          {rightAction}
        </View>
      </View>
      <Divider />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  titles: {
    flex: 1,
    gap: spacing.xs,
  },
  rightWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
