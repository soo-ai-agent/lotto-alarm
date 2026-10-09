import { fromNumberColumn, getDatabase, runInTransaction, toNumberColumn } from '../../common/storage/database';
import type { SQLiteDatabase } from 'expo-sqlite';
import type { Draw, DrawByRound } from '../../common/types/lotto';

interface DrawRow {
  round: number;
  draw_date: string;
  numbers: string;
  bonus: number;
}

export async function readDraws(): Promise<DrawByRound> {
  const database: SQLiteDatabase = await getDatabase();
  const rows: DrawRow[] = await database.getAllAsync(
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

/** 확정된 추첨 결과는 바뀌지 않으므로 이미 있는 회차는 건드리지 않는다 */
export function insertDraws(draws: Draw[]): Promise<void> {
  return runInTransaction(async (database) => {
    for (const draw of draws) {
      await database.runAsync(
        `INSERT INTO draws (round, draw_date, numbers, bonus) VALUES (?, ?, ?, ?)
         ON CONFLICT(round) DO NOTHING`,
        draw.round,
        draw.drawDate,
        toNumberColumn(draw.numbers),
        draw.bonus,
      );
    }
  });
}
