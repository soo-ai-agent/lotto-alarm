import { fromNumberColumn, getDatabase, toNumberColumn } from '../../common/api/database';
import type { Draw, DrawByRound } from '../../common/types/lotto';

interface DrawRow {
  round: number;
  draw_date: string;
  numbers: string;
  bonus: number;
}

export async function readDraws(): Promise<DrawByRound> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<DrawRow>(
    'SELECT round, draw_date, numbers, bonus FROM draws',
  );

  const byRound: DrawByRound = {};
  for (const row of rows) {
    byRound[row.round] = {
      round: row.round,
      drawDate: row.draw_date,
      numbers: fromNumberColumn(row.numbers),
      bonus: row.bonus,
    };
  }
  return byRound;
}

/** 같은 회차를 다시 조회하는 경우가 있어 덮어쓴다 */
export async function upsertDraws(draws: Draw[]): Promise<void> {
  const database = await getDatabase();
  await database.withTransactionAsync(async () => {
    for (const draw of draws) {
      await database.runAsync(
        `INSERT INTO draws (round, draw_date, numbers, bonus) VALUES (?, ?, ?, ?)
         ON CONFLICT(round) DO UPDATE SET
           draw_date = excluded.draw_date,
           numbers = excluded.numbers,
           bonus = excluded.bonus`,
        draw.round,
        draw.drawDate,
        toNumberColumn(draw.numbers),
        draw.bonus,
      );
    }
  });
}
