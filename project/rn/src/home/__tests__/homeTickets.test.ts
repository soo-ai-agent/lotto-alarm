import { countWonTickets, sortForHome } from '../lib/homeTickets';
import { DrawStatus } from '../../common/enums/lotto';
import {
  FIFTH_PRIZE_NUMBERS, NO_PRIZE_NUMBERS, sampleDraw, sampleTicket, SECOND_PRIZE_NUMBERS
} from '../../common/__tests__/fixtures';
import type { DrawState, Ticket } from '../../common/types/lotto';

const drawn: DrawState = { status: DrawStatus.DRAWN, draw: sampleDraw };
const tickets: Ticket[] = [
  sampleTicket('lost', 1253, NO_PRIZE_NUMBERS), sampleTicket('fifth', 1253, FIFTH_PRIZE_NUMBERS),
  sampleTicket('second', 1253, SECOND_PRIZE_NUMBERS),
];

describe('sortForHome', () => {
  it('추첨 뒤에는 당첨 용지를 등수 높은 순으로 앞에 둔다', () => {
    expect(sortForHome(tickets, drawn).map((ticket) => ticket.id)).toEqual(['second', 'fifth', 'lost']);
  });

  it('추첨 전에는 받은 순서(최근 등록 순)를 그대로 둔다', () => {
    expect(sortForHome(tickets, { status: DrawStatus.WAITING })).toEqual(tickets);
  });
});

describe('countWonTickets', () => {
  it('당첨 게임이 있는 용지만 센다', () => {
    expect(countWonTickets(tickets, drawn)).toBe(2);
  });
});
