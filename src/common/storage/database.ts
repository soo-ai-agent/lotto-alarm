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
  bonus INTEGER NOT NULL,
  prizes TEXT NOT NULL DEFAULT '',
  winner_counts TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY NOT NULL,
  value TEXT NOT NULL
);
`;

let opening: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (opening === null) {
    opening = open();
    void opening.catch(() => {
      opening = null;
    });
  }
  return opening;
}

async function open(): Promise<SQLite.SQLiteDatabase> {
  const database: SQLite.SQLiteDatabase = await SQLite.openDatabaseAsync(DatabaseName.MAIN);
  await database.execAsync(SCHEMA);
  await addDrawTextColumn(database, 'prizes');
  await addDrawTextColumn(database, 'winner_counts');
  return database;
}

/** CREATE TABLE IF NOT EXISTS 는 이미 있는 표에 컬럼을 더하지 않는다 — 그 컬럼이 생기기 전에 설치한 기기를 맞춘다 */
async function addDrawTextColumn(database: SQLite.SQLiteDatabase, name: 'prizes' | 'winner_counts'): Promise<void> {
  const columns: { name: string }[] = await database.getAllAsync('PRAGMA table_info(draws)');
  if (columns.some((column) => column.name === name)) {
    return;
  }
  await database.execAsync(`ALTER TABLE draws ADD COLUMN ${name} TEXT NOT NULL DEFAULT ''`);
}

export function toNumberColumn(numbers: number[]): string {
  return numbers.join(',');
}

export function fromNumberColumn(column: string): number[] {
  return column.split(',').map(Number);
}

// 동시에 트랜잭션을 열면 SQLite 가 "cannot start a transaction within a transaction" 으로 거부한다
let pendingWrite: Promise<void> = Promise.resolve();

export function runInTransaction(work: (database: SQLite.SQLiteDatabase) => Promise<void>): Promise<void> {
  const next: Promise<void> = pendingWrite.then(async () => {
    const database: SQLite.SQLiteDatabase = await getDatabase();
    await database.withTransactionAsync(() => work(database));
  });
  // 앞선 쓰기가 실패해도 다음 쓰기는 이어 간다
  pendingWrite = next.catch(() => undefined);
  return next;
}
