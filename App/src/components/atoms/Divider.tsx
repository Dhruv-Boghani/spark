import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../../state/ThemeContext';

/**
 * Horizontal separator atom.
 */
export function Divider() {
  const { colors } = useTheme();
  return <View style={[styles.line, { backgroundColor: colors.divider }]} />;
}

const styles = StyleSheet.create({
  line: {
    height: 1,
    width: '100%',
  },
});
