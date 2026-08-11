import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKey } from '../enums/storage';
import type { Draw, DrawByRound, Ticket } from '../types/lotto';

async function readJson<T>(key: StorageKey, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return fallback;
  return JSON.parse(raw) as T;
}

export function readTickets(): Promise<Ticket[]> {
  return readJson<Ticket[]>(StorageKey.TICKETS, []);
}

export function writeTickets(tickets: Ticket[]): Promise<void> {
  return AsyncStorage.setItem(StorageKey.TICKETS, JSON.stringify(tickets));
}

export function readDraws(): Promise<DrawByRound> {
  return readJson<DrawByRound>(StorageKey.DRAWS, {});
}

export function writeDraws(draws: DrawByRound): Promise<void> {
  return AsyncStorage.setItem(StorageKey.DRAWS, JSON.stringify(draws));
}

export type { Draw };
