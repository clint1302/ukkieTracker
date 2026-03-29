import React, { useMemo } from 'react';
import { SectionList, StyleSheet, View } from 'react-native';
import { ActivityIndicator, FAB, Text } from 'react-native-paper';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { FeedCard } from '../components/FeedCard';
import { useFeedEntriesContext } from '../hooks/FeedEntriesContext';
import { RootStackParamList } from '../types/navigation';
import { FeedEntry } from '../types/FeedEntry';
import { getDayKey, getDayLabel } from '../utils/date';

type Section = {
  title: string;
  data: FeedEntry[];
};

export const FeedListScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { entries, isLoading } = useFeedEntriesContext();

  const sections = useMemo(() => {
    const sectionMap = new Map<string, Section>();
    // Group entries by day (the list is already sorted by dateTime DESC).
    entries.forEach((entry) => {
      const date = new Date(entry.dateTime);
      const key = getDayKey(date);
      const label = getDayLabel(date);
      if (!sectionMap.has(key)) {
        sectionMap.set(key, { title: label, data: [] });
      }
      sectionMap.get(key)?.data.push(entry);
    });

    return Array.from(sectionMap.values());
  }, [entries]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
        <Text style={styles.loadingText}>Loading feed entries...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <FeedCard
            entry={item}
            onPress={(entryId) => navigation.navigate('FeedDetail', { entryId })}
          />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>{section.title}</Text>
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text variant="titleMedium">No feed entries yet</Text>
            <Text variant="bodyMedium">Tap the + button to add the first one.</Text>
          </View>
        }
        stickySectionHeadersEnabled={false}
      />
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('FeedEdit')}
        label="Add"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
    paddingBottom: 96,
  },
  sectionHeader: {
    marginBottom: 12,
    marginTop: 8,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 24,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    opacity: 0.7,
  },
});
