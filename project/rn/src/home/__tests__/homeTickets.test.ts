import { HOME_GAME_LIMIT, toHomeTickets } from '../lib/homeTickets';
import { countGames } from '../../common/lib/lottoRules';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Ticket } from '../../common/types/lotto';

function ticket(id: string, gameCount: number): Ticket {
  return {
    id,
    round: 1237,
    registeredAt: '2026-08-10T03:00:00.000Z',
    source: TicketSource.QR,
    games: Array.from({ length: gameCount }, (_unused, index) => ({
      label: 'ABCDE'[index] as GameLabel,
      mode: PickMode.AUTO,
      numbers: [1, 2, 3, 4, 5, index + 6],
    })),
  };
}

describe('countGames', () => {
  it('용지에 걸친 게임 수를 모두 센다', () => {
    expect(countGames([ticket('a', 5), ticket('b', 3)])).toBe(8);
  });
});

describe('toHomeTickets', () => {
  it('상한 이하면 그대로 둔다', () => {
    const tickets: Ticket[] = [ticket('a', 2), ticket('b', 1)];
    expect(countGames(toHomeTickets(tickets))).toBe(3);
  });

  it('상한을 넘으면 앞에서부터 잘라낸다', () => {
    const trimmed: Ticket[] = toHomeTickets([ticket('a', 5), ticket('b', 3)]);
    expect(countGames(trimmed)).toBe(HOME_GAME_LIMIT);
    expect(trimmed).toHaveLength(1);
  });

  it('용지 경계를 넘어가며 채운다', () => {
    const trimmed: Ticket[] = toHomeTickets([ticket('a', 2), ticket('b', 4)]);
    expect(countGames(trimmed)).toBe(HOME_GAME_LIMIT);
    expect(trimmed).toHaveLength(2);
    expect(trimmed[1].games).toHaveLength(1);
  });

  it('원본 용지를 고치지 않는다', () => {
    const original: Ticket = ticket('a', 5);
    toHomeTickets([original]);
    expect(original.games).toHaveLength(5);
  });
});
