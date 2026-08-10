import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Draw, DrawByRound, Ticket } from '../types/lotto';

const TICKETS_KEY = 'lotto-log/tickets/v1';
const DRAWS_KEY = 'lotto-log/draws/v1';

async function readJson<T>(key: string, fallback: T): Promise<T> {
  const raw = await AsyncStorage.getItem(key);
  if (raw === null) return fallback;
  return JSON.parse(raw) as T;
}

export function readTickets(): Promise<Ticket[]> {
  return readJson<Ticket[]>(TICKETS_KEY, []);
}

export function writeTickets(tickets: Ticket[]): Promise<void> {
  return AsyncStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

export function readDraws(): Promise<DrawByRound> {
  return readJson<DrawByRound>(DRAWS_KEY, {});
}

export function writeDraws(draws: DrawByRound): Promise<void> {
  return AsyncStorage.setItem(DRAWS_KEY, JSON.stringify(draws));
}

export type { Draw };
