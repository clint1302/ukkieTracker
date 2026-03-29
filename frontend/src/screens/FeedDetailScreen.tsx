import React, { useMemo } from 'react';
import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useFeedEntriesContext } from '../hooks/FeedEntriesContext';
import { RootStackParamList } from '../types/navigation';
import { formatDateTime } from '../utils/date';

type Props = NativeStackScreenProps<RootStackParamList, 'FeedDetail'>;

export const FeedDetailScreen = ({ navigation, route }: Props) => {
  const { entries, removeEntry } = useFeedEntriesContext();

  const entry = useMemo(
    () => entries.find((item) => item.id === route.params.entryId),
    [entries, route.params.entryId]
  );

  if (!entry) {
    return (
      <View style={styles.center}>
        <Text variant="titleMedium">Entry not found</Text>
        <Button mode="contained" onPress={() => navigation.goBack()}>
          Go back
        </Button>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert('Delete entry', 'Are you sure you want to delete this entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          await removeEntry(entry.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {entry.photoUri ? (
        <Image source={{ uri: entry.photoUri }} style={styles.image} />
      ) : null}
      <Text variant="headlineSmall" style={styles.title}>
        {entry.title}
      </Text>
      <Text variant="bodyMedium" style={styles.dateText}>
        {formatDateTime(new Date(entry.dateTime))}
      </Text>
      {entry.description ? (
        <Text variant="bodyLarge" style={styles.description}>
          {entry.description}
        </Text>
      ) : null}
      <View style={styles.actions}>
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('FeedEdit', { entryId: entry.id })}
        >
          Edit
        </Button>
        <Button mode="contained" onPress={handleDelete}>
          Delete
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 16,
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 16,
  },
  title: {
    fontWeight: '600',
  },
  dateText: {
    opacity: 0.7,
  },
  description: {
    lineHeight: 22,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 24,
  },
});
