import { toTicketCards } from '../lib/ticketCards';
import { GameBadgeKind } from '../enums/ticketCard';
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
const waiting: DrawState = { status: DrawStatus.WAITING };

function ticketWith(...numberSets: number[][]): Ticket {
  const labels: GameLabel[] = [GameLabel.A, GameLabel.B];
  return {
    id: 'ticket-1',
    round: 1237,
    registeredAt: '2026-08-10T03:00:00.000Z',
    source: TicketSource.QR,
    games: numberSets.map((numbers, index) => ({ label: labels[index], mode: PickMode.AUTO, numbers })),
  };
}

describe('toTicketCards', () => {
  it('추첨 전에는 추첨 대기 배지를 달고 볼을 회색으로 칠하지 않는다', () => {
    const [game] = toTicketCards([ticketWith([1, 2, 3, 4, 5, 6])], waiting)[0].games;
    expect(game.badge.kind).toBe(GameBadgeKind.WAITING);
    expect(game.mutedNumbers).toEqual([]);
  });

  it('3개 맞힌 게임은 5등 배지를 달고 못 맞힌 번호만 회색으로 칠한다', () => {
    const [game] = toTicketCards([ticketWith([3, 11, 17, 40, 44, 45])], drawn)[0].games;
    expect(game.badge).toEqual({ kind: GameBadgeKind.PRIZE, text: '5등' });
    expect(game.mutedNumbers).toEqual([40, 44, 45]);
  });

  it('1·2등만 강조 배지를 쓴다', () => {
    const [game] = toTicketCards([ticketWith([3, 11, 17, 26, 34, 7])], drawn)[0].games;
    expect(game.badge.kind).toBe(GameBadgeKind.TOP_PRIZE);
  });

  it('낙첨은 강조 없는 낙첨 배지다', () => {
    const [game] = toTicketCards([ticketWith([1, 2, 4, 5, 6, 8])], drawn)[0].games;
    expect(game.badge).toEqual({ kind: GameBadgeKind.NO_MATCH, text: '낙첨' });
  });
});
