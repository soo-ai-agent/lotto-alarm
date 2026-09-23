import * as SQLite from 'expo-sqlite';
import { DatabaseName } from '../enums/storage';

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS tickets (
  id TEXT PRIMARY KEY NOT NULL,
  round INTEGER NOT NULL,
  registered_at TEXT NOT NULL,
  source TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS games (
  ticket_id TEXT NOT NULL REFERENCES tickets(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  label TEXT NOT NULL,
  mode TEXT NOT NULL,
  numbers TEXT NOT NULL,
  PRIMARY KEY (ticket_id, position)
);

CREATE TABLE IF NOT EXISTS draws (
  round INTEGER PRIMARY KEY NOT NULL,
  draw_date TEXT NOT NULL,
  numbers TEXT NOT NULL,
  bonus INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);
`;

/** 연결은 앱 생애에 하나만 연다. 열기 전에 여러 번 불려도 한 번만 열린다 */
let opening: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (opening === null) {
    opening = open().catch((error: unknown) => {
      opening = null;
      throw error;
    });
  }
  return opening;
}

async function open(): Promise<SQLite.SQLiteDatabase> {
  const database = await SQLite.openDatabaseAsync(DatabaseName.MAIN);
  await database.execAsync(SCHEMA);
  return database;
}

export function toNumberColumn(numbers: number[]): string {
  return numbers.join(',');
}

export function fromNumberColumn(column: string): number[] {
  return column.split(',').map(Number);
}
