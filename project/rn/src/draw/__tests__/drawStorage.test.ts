import { insertDraws, readDraws } from '../storage/drawStorage';
import { getDatabase } from '../../common/storage/database';
import { Rank } from '../../common/enums/lotto';
import type { SQLiteDatabase } from 'expo-sqlite';
import type { Draw, DrawByRound } from '../../common/types/lotto';

// jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 써서 앱의 스키마·SQL 이 그대로 돈다
beforeEach(async () => {
  const database: SQLiteDatabase = await getDatabase();
  await database.execAsync('DELETE FROM draws;');
});

const announced: Draw = {
  round: 1236,
  drawDate: '2026-08-08',
  numbers: [12, 18, 21, 29, 34, 38],
  bonus: 10,
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902, [Rank.FOURTH]: 50000,
    [Rank.FIFTH]: 5000,
  },
  winnerCountByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 11, [Rank.SECOND]: 87, [Rank.THIRD]: 2904, [Rank.FOURTH]: 146512,
    [Rank.FIFTH]: 2439186,
  },
};
const unannounced: Draw = {
  ...announced,
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 0, [Rank.SECOND]: 0, [Rank.THIRD]: 0, [Rank.FOURTH]: 0, [Rank.FIFTH]: 0,
  },
};

describe('회차 저장', () => {
  it('이미 저장한 회차는 덮어쓰지 않는다 — 확정된 추첨 결과는 바뀌지 않는다', async () => {
    await insertDraws([announced]);
    await insertDraws([{ ...announced, numbers: [1, 2, 3, 4, 5, 6], bonus: 7 }]);

    const draws: DrawByRound = await readDraws();
    expect(Object.keys(draws)).toHaveLength(1);
    expect(draws[1236]).toEqual(announced);
  });

  it('당첨금이 집계 전이던 회차는 나중에 받은 금액으로 채운다', async () => {
    await insertDraws([unannounced]);
    await insertDraws([announced]);

    expect((await readDraws())[1236]).toEqual(announced);
  });
});
