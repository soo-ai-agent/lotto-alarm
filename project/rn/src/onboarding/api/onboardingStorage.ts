import { getDatabase } from '../../common/api/database';
import { SettingKey } from '../../common/enums/storage';

const DONE = 'true';

export async function readOnboardingDone(): Promise<boolean> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    SettingKey.ONBOARDING_DONE,
  );
  return row !== null && row.value === DONE;
}

export async function writeOnboardingDone(): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO settings (key, value) VALUES (?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    SettingKey.ONBOARDING_DONE,
    DONE,
  );
}
