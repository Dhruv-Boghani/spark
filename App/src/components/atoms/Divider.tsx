import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../../theme/tokens';

/**
 * Horizontal separator atom.
 */
export function Divider() {
  return <View style={styles.line} />;
}

const styles = StyleSheet.create({
  line: {
    height: 1,
    backgroundColor: colors.divider,
    width: '100%',
  },
});
