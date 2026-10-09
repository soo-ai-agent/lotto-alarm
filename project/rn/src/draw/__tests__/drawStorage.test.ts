import { insertDraws, readDraws } from '../storage/drawStorage';
import { getDatabase } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
import type { Draw, DrawByRound } from '../../common/types/lotto';

// jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 써서 앱의 스키마·SQL 이 그대로 돈다
beforeEach(async () => {
  const database: SQLiteDatabase = await getDatabase();
  await database.execAsync('DELETE FROM draws;');
});

describe('회차 저장', () => {
  it('이미 저장한 회차는 덮어쓰지 않는다 — 확정된 추첨 결과는 바뀌지 않는다', async () => {
    const confirmed: Draw = { round: 1236, drawDate: '2026-08-08', numbers: [12, 18, 21, 29, 34, 38], bonus: 10 };
    await insertDraws([confirmed]);
    await insertDraws([{ round: 1236, drawDate: '2026-08-08', numbers: [1, 2, 3, 4, 5, 6], bonus: 7 }]);

    const draws: DrawByRound = await readDraws();
    expect(Object.keys(draws)).toHaveLength(1);
    expect(draws[1236]).toEqual(confirmed);
  });
});
