import { getDatabase } from '../../common/api/database';
import { SettingKey } from '../../common/enums/storage';

/** 온보딩 완료 표시로 저장하는 값 */
const DONE = 'true';

export async function readOnboardingDone(): Promise<boolean> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE key = ?',
    SettingKey.ONBOARDING_DONE,
  );
  // 한 번도 저장한 적이 없으면 행이 없다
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
