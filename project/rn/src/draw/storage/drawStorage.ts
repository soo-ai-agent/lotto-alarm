import { fromNumberColumn, getDatabase, runInTransaction, toNumberColumn } from '../../common/storage/database';
import { isPrizeAnnounced } from '../../common/lib/lottoRules';
import { Rank } from '../../common/enums/lotto';
import type { SQLiteDatabase } from 'expo-sqlite';
import type { Draw, DrawByRound } from '../../common/types/lotto';

interface DrawRow {
  round: number;
  draw_date: string;
  numbers: string;
  bonus: number;
  /** 1~5등 1인당 당첨금을 쉼표로 이은 것. 집계 전에 저장했거나 이 컬럼 전에 저장한 회차는 빈 문자열 */
  prizes: string;
}

const WINNING_RANKS: readonly Rank[] = [Rank.FIRST, Rank.SECOND, Rank.THIRD, Rank.FOURTH, Rank.FIFTH];

export async function readDraws(): Promise<DrawByRound> {
  const database: SQLiteDatabase = await getDatabase();
  const rows: DrawRow[] = await database.getAllAsync('SELECT round, draw_date, numbers, bonus, prizes FROM draws');

  const byRound: DrawByRound = {};
  for (const row of rows) {
    byRound[row.round] = {
      round: row.round,
      drawDate: row.draw_date,
      numbers: fromNumberColumn(row.numbers),
      bonus: row.bonus,
      prizeByRank: fromPrizeColumn(row.prizes),
    };
  }
  return byRound;
}

/** 확정된 당첨번호는 바뀌지 않으므로 덮어쓰지 않는다 — 비어 있던 당첨금만 나중에 채운다 */
export function insertDraws(draws: Draw[]): Promise<void> {
  return runInTransaction(async (database) => {
    for (const draw of draws) {
      await database.runAsync(
        `INSERT INTO draws (round, draw_date, numbers, bonus, prizes) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(round) DO UPDATE SET prizes = excluded.prizes WHERE draws.prizes = ''`,
        draw.round,
        draw.drawDate,
        toNumberColumn(draw.numbers),
        draw.bonus,
        toPrizeColumn(draw),
      );
    }
  });
}

function toPrizeColumn(draw: Draw): string {
  if (!isPrizeAnnounced(draw)) {
    return '';
  }
  const prizes: number[] = [];
  for (const rank of WINNING_RANKS) {
    prizes.push(draw.prizeByRank[rank]);
  }
  return prizes.join(',');
}

function fromPrizeColumn(column: string): Record<Rank, number> {
  const prizeByRank: Record<Rank, number> = {
    [Rank.NONE]: 0, [Rank.FIRST]: 0, [Rank.SECOND]: 0, [Rank.THIRD]: 0, [Rank.FOURTH]: 0, [Rank.FIFTH]: 0,
  };
  if (column === '') {
    return prizeByRank;
  }
  const prizes: number[] = fromNumberColumn(column);
  for (const [index, rank] of WINNING_RANKS.entries()) {
    prizeByRank[rank] = prizes[index];
  }
  return prizeByRank;
}
