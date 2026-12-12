import { onlyWithTicket, toRoundRows, type RoundRowView } from '../lib/roundRows';
import {
  FIFTH_PRIZE_NUMBERS, NO_PRIZE_NUMBERS, sampleDraw, sampleTicket
} from '../../common/__tests__/fixtures';
import type { Ticket } from '../../common/types/lotto';

const LATEST: number = 1254;

function rowsOf(tickets: Ticket[]): RoundRowView[] {
  return toRoundRows(
    { tickets, draws: { 1253: sampleDraw } }, LATEST, 3, { selectedRound: 1253, select: () => undefined },
  );
}

describe('toRoundRows', () => {
  it('이번 회차부터 내림차순으로 놓고 이번 회차와 보고 있는 회차를 표시한다', () => {
    const rows: RoundRowView[] = rowsOf([]);
    expect(rows.map((row) => row.round)).toEqual([1254, 1253, 1252]);
    expect(rows[0].dateLabel).toBe('2026.12.12. · 이번 회차');
    expect(rows.map((row) => row.isSelected)).toEqual([false, true, false]);
  });

  it('용지가 있는 회차는 추첨 전·당첨·낙첨 요약을 적는다', () => {
    const waiting: RoundRowView[] = rowsOf([
      sampleTicket('a', 1254, NO_PRIZE_NUMBERS), sampleTicket('b', 1254, NO_PRIZE_NUMBERS),
    ]);
    expect(waiting[0].summary).toBe('추첨 전 · 내 용지 2장');
    expect(rowsOf([sampleTicket('a', 1253, FIFTH_PRIZE_NUMBERS)])[1].summary).toBe('내 용지 1장 · 5등 당첨');
    expect(rowsOf([sampleTicket('a', 1253, NO_PRIZE_NUMBERS)])[1].summary).toBe('내 용지 1장 · 낙첨');
  });

  it('용지가 없는 회차는 요약을 비운다', () => {
    expect(rowsOf([])[1].summary).toBe('');
  });
});

describe('onlyWithTicket', () => {
  it('용지를 등록한 회차만 남긴다', () => {
    const rows: RoundRowView[] = onlyWithTicket(rowsOf([sampleTicket('a', 1253, NO_PRIZE_NUMBERS)]));
    expect(rows.map((row) => row.round)).toEqual([1253]);
  });
});
