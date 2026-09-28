import { getDatabase } from '../../common/api/database';
import { SettingKey } from '../../common/enums/storage';

/** 한 번도 저장하지 않은 키는 null */
export async function readSetting(key: SettingKey): Promise<string | null> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE key = ?', key);
  return row === null ? null : row.value;
}

export async function writeSetting(key: SettingKey, value: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    key,
    value,
  );
}
