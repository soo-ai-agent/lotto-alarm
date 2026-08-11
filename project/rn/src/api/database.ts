import * as SQLite from 'expo-sqlite';
import { DatabaseName } from '../enums/storage';

/**
 * 내장 DB 스키마. 전부 IF NOT EXISTS 라 매 실행 걸어도 안전하다.
 * 번호 6개는 한 칸에 콤마로 이어 붙인다 — 번호 단위로 질의할 일이 없다.
 */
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
      // 실패한 약속을 남겨 두면 다시는 못 연다 — 비우고 다음 호출에서 재시도한다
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
