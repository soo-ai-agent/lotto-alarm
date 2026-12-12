import { readOnboardingDone, writeOnboardingDone } from '../storage/onboardingStorage';
import { getDatabase } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';

// jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 써서 앱의 스키마·SQL 이 그대로 돈다
beforeEach(async () => {
  const database: SQLiteDatabase = await getDatabase();
  await database.execAsync('DELETE FROM settings;');
});

describe('온보딩 표시', () => {
  it('저장하기 전에는 아직 안 본 것으로 본다', async () => {
    expect(await readOnboardingDone()).toBe(false);
  });

  it('저장한 뒤에는 다시 보여주지 않는다', async () => {
    await writeOnboardingDone();
    expect(await readOnboardingDone()).toBe(true);
  });

  it('두 번 저장해도 키가 하나뿐이라 깨지지 않는다', async () => {
    await writeOnboardingDone();
    await writeOnboardingDone();
    expect(await readOnboardingDone()).toBe(true);
  });
});
