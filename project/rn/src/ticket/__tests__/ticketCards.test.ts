import { toTicketCards } from '../lib/ticketCards';
import { GameBadgeKind } from '../enums/ticketCard';
import { DrawStatus, GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Draw, DrawState, Ticket } from '../../common/types/lotto';

const draw: Draw = { round: 1237, drawDate: '2026-08-15', numbers: [3, 11, 17, 26, 34, 42], bonus: 7 };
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
  it('추첨 전에는 추첨 대기 배지를 달고 맞힌 개수를 적지 않는다', () => {
    const [game] = toTicketCards([ticketWith([1, 2, 3, 4, 5, 6])], waiting)[0].games;
    expect(game.badge.kind).toBe(GameBadgeKind.WAITING);
    expect(game.matchLabel).toBe('');
    expect(game.mutedNumbers).toEqual([]);
  });

  it('3개 맞힌 게임은 5등 배지에 상금과 맞힌 개수를 적는다', () => {
    const [game] = toTicketCards([ticketWith([3, 11, 17, 40, 44, 45])], drawn)[0].games;
    expect(game.badge).toEqual({ kind: GameBadgeKind.PRIZE, text: '5등 · 5,000원' });
    expect(game.matchLabel).toBe('3개 일치');
  });

  it('1·2등만 강조 배지를 쓰고, 2등은 보너스를 따로 적는다', () => {
    const [game] = toTicketCards([ticketWith([3, 11, 17, 26, 34, 7])], drawn)[0].games;
    expect(game.badge.kind).toBe(GameBadgeKind.TOP_PRIZE);
    expect(game.matchLabel).toBe('5개 + 보너스 일치');
  });

  it('낙첨은 강조 없는 낙첨 배지이고, 하나도 못 맞히면 맞힌 개수를 적지 않는다', () => {
    const [game] = toTicketCards([ticketWith([1, 2, 4, 5, 6, 8])], drawn)[0].games;
    expect(game.badge).toEqual({ kind: GameBadgeKind.NO_MATCH, text: '낙첨' });
    expect(game.matchLabel).toBe('');
  });

  it('한 장뿐이면 순번을 적지 않고, 두 장 이상이면 순번을 적는다', () => {
    const ticket: Ticket = ticketWith([1, 2, 3, 4, 5, 6]);
    expect(toTicketCards([ticket], waiting)[0].orderLabel).toBe('');
    expect(toTicketCards([ticket, { ...ticket, id: 'ticket-2' }], waiting)[1].orderLabel).toBe('용지 2');
  });
});
