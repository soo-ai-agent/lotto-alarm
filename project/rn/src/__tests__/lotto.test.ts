import { judgeGame, judgeTicket, hasSameGames } from '../lib/lottoRules';
import { parseTicketQr } from '../lib/ticketQr';
import { currentRound, drawAt, isDrawn } from '../lib/round';
import { GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';
import type { Draw, Ticket } from '../types/lotto';

const draw: Draw = { round: 1156, numbers: [8, 13, 21, 29, 35, 42], bonus: 4, drawDate: '2026-08-01' };

describe('judgeGame', () => {
  it('6개 일치는 1등', () => expect(judgeGame([8, 13, 21, 29, 35, 42], draw).rank).toBe(Rank.FIRST));
  it('5개 + 보너스는 2등', () => expect(judgeGame([8, 13, 21, 29, 35, 4], draw).rank).toBe(Rank.SECOND));
  it('5개는 3등', () => expect(judgeGame([8, 13, 21, 29, 35, 44], draw).rank).toBe(Rank.THIRD));
  it('4개는 4등', () => expect(judgeGame([8, 13, 21, 29, 44, 45], draw).rank).toBe(Rank.FOURTH));
  it('3개는 5등', () => expect(judgeGame([8, 13, 21, 43, 44, 45], draw).rank).toBe(Rank.FIFTH));
  it('2개는 낙첨', () => expect(judgeGame([8, 13, 41, 43, 44, 45], draw).rank).toBe(Rank.NONE));
  it('4등 고정 당첨금은 5만원', () => expect(judgeGame([8, 13, 21, 29, 44, 45], draw).fixedPrize).toBe(50000));
});

describe('judgeTicket', () => {
  it('최고 등수와 고정 당첨금 합계를 낸다', () => {
    const ticket: Ticket = {
      id: 'ticket-1',
      round: 1156,
      registeredAt: '2026-07-30T00:00:00.000Z',
      source: TicketSource.QR,
      games: [
        { label: GameLabel.A, mode: PickMode.AUTO, numbers: [8, 13, 21, 43, 44, 45] },
        { label: GameLabel.B, mode: PickMode.AUTO, numbers: [1, 2, 3, 4, 5, 6] },
      ],
    };
    expect(judgeTicket(ticket, draw)).toEqual({ bestRank: Rank.FIFTH, fixedTotal: 5000 });
  });
});

describe('hasSameGames', () => {
  it('번호 순서가 달라도 같은 게임으로 본다', () => {
    const left = [{ label: GameLabel.A, mode: PickMode.AUTO, numbers: [3, 1, 2, 4, 5, 6] }];
    const right = [{ label: GameLabel.A, mode: PickMode.MANUAL, numbers: [1, 2, 3, 4, 5, 6] }];
    expect(hasSameGames(left, right)).toBe(true);
  });
});

describe('parseTicketQr', () => {
  it('회차와 게임을 읽는다', () => {
    const parsed = parseTicketQr('http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145');
    expect(parsed?.round).toBe(1157);
    expect(parsed?.games).toHaveLength(2);
    expect(parsed?.games[1].mode).toBe(PickMode.MANUAL);
  });
  it('형식이 다르면 null', () => expect(parseTicketQr('https://example.com')).toBeNull());
});

describe('currentRound', () => {
  it('추첨 직후에는 방금 추첨한 회차가 이번 회차', () => {
    const now = new Date('2026-08-08T12:00:00Z');
    expect(drawAt(currentRound(now)).getTime()).toBeLessThan(now.getTime());
  });
  it('일요일 06:00을 넘기면 다음 회차로 넘어간다', () => {
    const before = currentRound(new Date('2026-08-08T20:00:00Z'));
    const after = currentRound(new Date('2026-08-08T22:00:00Z'));
    expect(after).toBe(before + 1);
  });
});

describe('isDrawn', () => {
  it('추첨 전 회차는 false', () => {
    const now = new Date('2026-08-10T00:00:00Z');
    expect(isDrawn(currentRound(now), now)).toBe(false);
  });
});
