import { FeedEntry } from '../types/FeedEntry';
import { apiRequest } from './client';

export const getEntries = (): Promise<FeedEntry[]> =>
  apiRequest<FeedEntry[]>('/entries/');

export const createEntry = async (entry: Omit<FeedEntry, 'id'>): Promise<FeedEntry> =>
  apiRequest<FeedEntry>('/entries/', { method: 'POST', body: entry });

export const updateEntry = async (entry: FeedEntry): Promise<void> => {
  const { id, ...rest } = entry;
  await apiRequest<FeedEntry>(`/entries/${id}`, { method: 'PUT', body: rest });
};

export const deleteEntry = async (id: number): Promise<void> =>
  apiRequest<void>(`/entries/${id}`, { method: 'DELETE' });
