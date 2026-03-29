import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

export const SettingsScreen = () => (
  <View style={styles.container}>
    <Text variant="titleMedium">Settings</Text>
    <Text variant="bodyMedium" style={styles.subtitle}>
      More options are coming soon.
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
  },
  subtitle: {
    opacity: 0.7,
  },
});
