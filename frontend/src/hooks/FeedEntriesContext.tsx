import React, { createContext, useContext } from 'react';

import { FeedEntry } from '../types/FeedEntry';
import { useFeedEntries } from './useFeedEntries';

type FeedEntriesContextValue = {
  entries: FeedEntry[];
  isLoading: boolean;
  loadEntries: () => Promise<void>;
  addEntry: (entry: Omit<FeedEntry, 'id'>) => Promise<void>;
  editEntry: (entry: FeedEntry) => Promise<void>;
  removeEntry: (id: number) => Promise<void>;
};

const FeedEntriesContext = createContext<FeedEntriesContextValue | null>(null);

export const FeedEntriesProvider = ({ children }: { children: React.ReactNode }) => {
  const value = useFeedEntries();

  return <FeedEntriesContext.Provider value={value}>{children}</FeedEntriesContext.Provider>;
};

export const useFeedEntriesContext = () => {
  const context = useContext(FeedEntriesContext);
  if (!context) {
    throw new Error('useFeedEntriesContext must be used within FeedEntriesProvider');
  }
  return context;
};
