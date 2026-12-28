import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme/tokens';
import { AppText } from '../atoms';

export interface EmptyStateProps {
  title: string;
  subtitle: string;
}

/**
 * Molecule displaying a centered empty-list prompt.
 */
export function EmptyState({ title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <AppText variant="heading" color="secondary" style={styles.centered}>
        {title}
      </AppText>
      <AppText variant="caption" color="muted" style={styles.centered}>
        {subtitle}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    gap: spacing.xs,
  },
  centered: {
    textAlign: 'center',
  },
});
