import AsyncStorage from '@react-native-async-storage/async-storage';

import type { HistoryRecord } from '../types/history';

export const HISTORY_STORAGE_KEY = '@agrisense/history/v1';
const MAX_HISTORY_RECORDS = 50;

function isHistoryRecord(value: unknown): value is HistoryRecord {
  if (!value || typeof value !== 'object') return false;
  const record = value as Partial<HistoryRecord>;
  return typeof record.id === 'string' && typeof record.createdAt === 'string' &&
    (record.type === 'yield_prediction' || record.type === 'crop_recommendation') &&
    !!record.input && !!record.result;
}

export function createHistoryId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function getHistory(): Promise<HistoryRecord[]> {
  try {
    const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) {
      console.error('Stored AgriSense history is not an array.');
      return [];
    }
    return parsed.filter(isHistoryRecord).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, MAX_HISTORY_RECORDS);
  } catch (error) {
    console.error('Failed to read AgriSense history:', error);
    return [];
  }
}

export async function saveHistory(record: HistoryRecord): Promise<void> {
  try {
    const records = await getHistory();
    const next = [record, ...records.filter((item) => item.id !== record.id)]
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
      .slice(0, MAX_HISTORY_RECORDS);
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    console.error('Failed to save AgriSense history:', error);
  }
}

export async function deleteHistory(id: string): Promise<void> {
  try {
    const records = await getHistory();
    await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(records.filter((record) => record.id !== id)));
  } catch (error) {
    console.error('Failed to delete AgriSense history:', error);
  }
}

export async function clearHistory(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear AgriSense history:', error);
  }
}
