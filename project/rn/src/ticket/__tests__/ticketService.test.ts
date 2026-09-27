import { inspectQr } from '../services/ticketService';
import { RegisterTicketResult } from '../../common/enums/results';
import { GameLabel, PickMode, TicketSource } from '../../common/enums/lotto';
import type { Ticket } from '../../common/types/lotto';

const RAW_QR = 'http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145';

const saved: Ticket = {
  id: 'ticket-1',
  round: 1157,
  registeredAt: '2026-08-08T00:00:00.000Z',
  source: TicketSource.QR,
  games: [
    { label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 8, 11, 24, 33, 40] },
    { label: GameLabel.B, mode: PickMode.MANUAL, numbers: [7, 12, 19, 26, 31, 45] },
  ],
};

describe('inspectQr', () => {
  it('처음 보는 티켓이면 저장하지 않고 내용만 돌려준다', () => {
    const outcome = inspectQr(RAW_QR, []);
    expect(outcome.result).toBe(RegisterTicketResult.OK);
    expect(outcome.parsed?.round).toBe(1157);
    expect(outcome.parsed?.games).toHaveLength(2);
  });

  it('같은 회차·같은 번호는 중복', () => {
    const outcome = inspectQr(RAW_QR, [saved]);
    expect(outcome.result).toBe(RegisterTicketResult.DUPLICATED);
    expect(outcome.duplicatedTicket?.id).toBe('ticket-1');
  });

  it('형식이 다르면 INVALID_QR', () => {
    expect(inspectQr('https://example.com', []).result).toBe(RegisterTicketResult.INVALID_QR);
  });

  it('아직 판매되지 않은 미래 회차는 FUTURE_ROUND', () => {
    const futureQr = 'http://m.dhlottery.co.kr/?v=9999q030811243340';
    const outcome = inspectQr(futureQr, []);
    expect(outcome.result).toBe(RegisterTicketResult.FUTURE_ROUND);
    expect(outcome.parsed).toBeNull();
  });
});
