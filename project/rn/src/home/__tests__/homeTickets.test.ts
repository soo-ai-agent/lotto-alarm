import { HOME_GAME_LIMIT, toPurchasedTicketsLabels, type PurchasedTicketsLabels } from '../lib/homeTickets';
import { countGames } from '../../common/lib/lottoRules';
import { DrawStatus, GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Draw, DrawState, Ticket } from '../../common/types/lotto';

const draw: Draw = { round: 1237, drawDate: '2026-08-15', numbers: [3, 11, 17, 26, 34, 42], bonus: 7 };
const drawn: DrawState = { status: DrawStatus.DRAWN, draw };
const waiting: DrawState = { status: DrawStatus.WAITING };
const NO_MATCH: number[] = [1, 2, 4, 5, 6, 8];
const FIFTH: number[] = [3, 11, 17, 40, 44, 45];

function ticket(id: string, numberSets: number[][]): Ticket {
  return {
    id,
    round: 1237,
    registeredAt: '2026-08-10T03:00:00.000Z',
    source: TicketSource.QR,
    games: numberSets.map((numbers, index) => ({ label: 'ABCDE'[index] as GameLabel, mode: PickMode.AUTO, numbers })),
  };
}

function rowNumbers(labels: PurchasedTicketsLabels): number[][] {
  const shown: number[][] = [];
  for (const group of labels.groups) {
    for (const row of group.rows) {
      shown.push(row.numbers);
    }
  }
  return shown;
}

describe('countGames', () => {
  it('용지에 걸친 게임 수를 모두 센다', () => {
    expect(countGames([ticket('a', [NO_MATCH, NO_MATCH]), ticket('b', [NO_MATCH])])).toBe(3);
  });
});

describe('toPurchasedTicketsLabels', () => {
  it('추첨 뒤에는 당첨된 게임이 든 용지와 그 게임을 맨 앞에 둔다', () => {
    const labels: PurchasedTicketsLabels = toPurchasedTicketsLabels(
      [ticket('new', [NO_MATCH]), ticket('old', [NO_MATCH, FIFTH])],
      drawn,
    );
    expect(labels.groups[0].id).toBe('old');
    expect(rowNumbers(labels)[0]).toEqual(FIFTH);
    expect(labels.summary).toBe('1게임 당첨');
  });

  it('상한을 넘는 게임은 접고 전체 보기를 단다', () => {
    const many: number[][] = [NO_MATCH, NO_MATCH, NO_MATCH, NO_MATCH, NO_MATCH];
    const tickets: Ticket[] = [ticket('a', many), ticket('b', [NO_MATCH])];
    const labels: PurchasedTicketsLabels = toPurchasedTicketsLabels(tickets, waiting);
    expect(rowNumbers(labels)).toHaveLength(HOME_GAME_LIMIT);
    expect(labels.moreGamesLabel).not.toBe('');
  });
});
