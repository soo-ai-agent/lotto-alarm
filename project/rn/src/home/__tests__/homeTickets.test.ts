import { toBestTicketId } from '../lib/homeTickets';
import { DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../../common/enums/lotto';
import type { Draw, DrawState, Ticket } from '../../common/types/lotto';

const draw: Draw = {
  round: 1237, drawDate: '2026-08-15', numbers: [3, 11, 17, 26, 34, 42], bonus: 7,
  prizeByRank: {
    [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902, [Rank.FOURTH]: 50000,
    [Rank.FIFTH]: 5000,
  },
};
const drawn: DrawState = { status: DrawStatus.DRAWN, draw };
const NO_MATCH: number[] = [1, 2, 4, 5, 6, 8];
const FIFTH: number[] = [3, 11, 17, 40, 44, 45];
const FOURTH: number[] = [3, 11, 17, 26, 44, 45];

function ticket(id: string, numberSets: number[][]): Ticket {
  return {
    id,
    round: 1237,
    registeredAt: '2026-08-10T03:00:00.000Z',
    source: TicketSource.QR,
    games: numberSets.map((numbers, index) => ({ label: 'ABCDE'[index] as GameLabel, mode: PickMode.AUTO, numbers })),
  };
}

describe('toBestTicketId', () => {
  it('가장 높은 등수에 당첨된 용지를 고른다 — 홈이 그 탭을 먼저 연다', () => {
    const tickets: Ticket[] = [
      ticket('none', [NO_MATCH]), ticket('fifth', [FIFTH]), ticket('fourth', [NO_MATCH, FOURTH]),
    ];
    expect(toBestTicketId(tickets, drawn)).toBe('fourth');
  });

  it('당첨이 없으면 빈 문자열 — 첫 탭을 연다', () => {
    expect(toBestTicketId([ticket('none', [NO_MATCH])], drawn)).toBe('');
  });
});
