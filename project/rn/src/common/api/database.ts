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

/**
 * 쓰기를 한 줄로 세운다. 홈 판정과 회차 조회가 동시에 저장하면
 * SQLite 가 "cannot start a transaction within a transaction" 으로 거부한다 (실기기에서 확인).
 */
let pendingWrite: Promise<unknown> = Promise.resolve();

export function runInTransaction(work: (database: SQLite.SQLiteDatabase) => Promise<void>): Promise<void> {
  const next = pendingWrite.then(async () => {
    const database = await getDatabase();
    await database.withTransactionAsync(() => work(database));
  });
  // 앞선 쓰기가 실패해도 다음 쓰기는 계속 진행해야 한다
  pendingWrite = next.catch(() => undefined);
  return next;
}
