import { useCallback, useEffect, useState } from 'react';

import { createEntry, deleteEntry, getEntries, updateEntry } from '../api/entries';
import { FeedEntry } from '../types/FeedEntry';

export const useFeedEntries = () => {
  const [entries, setEntries] = useState<FeedEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadEntries = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await getEntries();
      setEntries(data);
    } catch (error) {
      console.error('Failed to load entries', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEntries();
  }, [loadEntries]);

  const addEntry = useCallback(
    async (entry: Omit<FeedEntry, 'id'>) => {
      await createEntry(entry);
      await loadEntries();
    },
    [loadEntries]
  );

  const editEntry = useCallback(
    async (entry: FeedEntry) => {
      await updateEntry(entry);
      await loadEntries();
    },
    [loadEntries]
  );

  const removeEntry = useCallback(
    async (id: number) => {
      await deleteEntry(id);
      await loadEntries();
    },
    [loadEntries]
  );

  return {
    entries,
    isLoading,
    loadEntries,
    addEntry,
    editEntry,
    removeEntry,
  };
};
