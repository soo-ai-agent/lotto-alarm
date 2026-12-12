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
  /** 1~5등 당첨 게임 수를 쉼표로 이은 것. 빈 문자열인 경우는 prizes 와 같다 */
  winner_counts: string;
}

const WINNING_RANKS: readonly Rank[] = [Rank.FIRST, Rank.SECOND, Rank.THIRD, Rank.FOURTH, Rank.FIFTH];

export async function readDraws(): Promise<DrawByRound> {
  const database: SQLiteDatabase = await getDatabase();
  const rows: DrawRow[] = await database.getAllAsync(
    'SELECT round, draw_date, numbers, bonus, prizes, winner_counts FROM draws',
  );

  const byRound: DrawByRound = {};
  for (const row of rows) {
    byRound[row.round] = {
      round: row.round,
      drawDate: row.draw_date,
      numbers: fromNumberColumn(row.numbers),
      bonus: row.bonus,
      prizeByRank: fromRankColumn(row.prizes),
      winnerCountByRank: fromRankColumn(row.winner_counts),
    };
  }
  return byRound;
}

/** 확정된 당첨번호는 바뀌지 않으므로 덮어쓰지 않는다 — 비어 있던 당첨금·당첨 게임 수만 나중에 채운다 */
export function insertDraws(draws: Draw[]): Promise<void> {
  return runInTransaction(async (database) => {
    for (const draw of draws) {
      await database.runAsync(
        `INSERT INTO draws (round, draw_date, numbers, bonus, prizes, winner_counts) VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(round) DO UPDATE SET prizes = excluded.prizes, winner_counts = excluded.winner_counts
         WHERE draws.prizes = '' OR draws.winner_counts = ''`,
        draw.round,
        draw.drawDate,
        toNumberColumn(draw.numbers),
        draw.bonus,
        toRankColumn(draw, draw.prizeByRank),
        toRankColumn(draw, draw.winnerCountByRank),
      );
    }
  });
}

/** 당첨금과 당첨 게임 수는 함께 발표된다 — 집계 전이면 둘 다 비워 둔다 */
function toRankColumn(draw: Draw, valueByRank: Record<Rank, number>): string {
  if (!isPrizeAnnounced(draw)) {
    return '';
  }
  const values: number[] = [];
  for (const rank of WINNING_RANKS) {
    values.push(valueByRank[rank]);
  }
  return values.join(',');
}

function fromRankColumn(column: string): Record<Rank, number> {
  const valueByRank: Record<Rank, number> = {
    [Rank.NONE]: 0, [Rank.FIRST]: 0, [Rank.SECOND]: 0, [Rank.THIRD]: 0, [Rank.FOURTH]: 0, [Rank.FIFTH]: 0,
  };
  if (column === '') {
    return valueByRank;
  }
  const values: number[] = fromNumberColumn(column);
  for (const [index, rank] of WINNING_RANKS.entries()) {
    valueByRank[rank] = values[index];
  }
  return valueByRank;
}
