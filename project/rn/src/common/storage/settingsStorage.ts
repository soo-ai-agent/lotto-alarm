import type { SQLiteDatabase } from 'expo-sqlite';
import { getDatabase } from './database';
import { SettingKey } from '../enums/storage';

/** 한 번도 저장하지 않은 키는 빈 문자열 */
export async function readSetting(key: SettingKey): Promise<string> {
  const database: SQLiteDatabase = await getDatabase();
  const row: { value: string } | null = await database.getFirstAsync('SELECT value FROM settings WHERE key = ?', key);
  if (row === null) {
    return '';
  }
  return row.value;
}

export async function writeSetting(key: SettingKey, value: string): Promise<void> {
  const database: SQLiteDatabase = await getDatabase();
  await database.runAsync(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    key,
    value,
  );
}
