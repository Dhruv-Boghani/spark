import React from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';
import { spacing } from '../../theme/tokens';

export interface SectionScreenTemplateProps {
  header: React.ReactNode;
  inputBar: React.ReactNode;
  content: React.ReactNode;
}

/**
 * Page-level layout template with header, quick-input, and scrollable content slots.
 */
export function SectionScreenTemplate({
  header,
  inputBar,
  content,
}: SectionScreenTemplateProps) {
  const { colors } = useTheme();

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.container}>
        <View style={styles.headerSlot}>{header}</View>
        <View style={styles.inputSlot}>{inputBar}</View>
        <View style={styles.contentSlot}>{content}</View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  headerSlot: {},
  inputSlot: {},
  contentSlot: {
    flex: 1,
  },
});
