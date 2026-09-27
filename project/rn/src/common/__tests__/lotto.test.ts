import { judgeGame, judgeTicket, hasSameGames, toCelebrationLevel } from '../lib/lottoRules';
import { parseTicketQr } from '../../ticket/lib/ticketQr';
import {
  currentRound,
  daysUntilDraw,
  drawAt,
  formatRegisteredDate,
  isDrawn,
  isSellableRound,
  latestDrawnRound,
  timeUntilDraw,
} from '../lib/round';
import { CelebrationLevel, GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';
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
  // 실제 용지 QR 이 담고 있는 URL 형식 (docs/TICKET_QR.md)
  const REAL_TICKET =
    'http://m.dhlottery.co.kr/qr.do?method=winQr&v=1157m071822232944m131418223539m051617202641m012328303435m0507122025260000000645.net';

  it('실제 용지 형식에서 회차와 5게임을 읽는다', () => {
    const parsed = parseTicketQr(REAL_TICKET);
    expect(parsed?.round).toBe(1157);
    expect(parsed?.games).toHaveLength(5);
    expect(parsed?.games[0].numbers).toEqual([7, 18, 22, 23, 29, 44]);
    expect(parsed?.games[4].numbers).toEqual([5, 7, 12, 20, 25, 26]);
  });

  it('꼬리의 일련번호를 게임으로 오인하지 않는다', () => {
    // 마지막 게임 뒤 0000000645.net 은 번호가 아니다
    expect(parseTicketQr(REAL_TICKET)?.games.every((game) => game.numbers.length === 6)).toBe(true);
  });

  it('게임이 하나뿐인 용지도 읽는다', () => {
    const parsed = parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr&v=1107m061430314041');
    expect(parsed?.round).toBe(1107);
    expect(parsed?.games).toHaveLength(1);
  });

  // 실기기로 확인한 실물 용지 (2026-09, 1243회 1게임 구매)
  // 도메인이 qr.dhlottery.co.kr 이고, 사지 않은 슬롯이 n000000000000 으로 채워져 온다
  const REAL_ONE_GAME =
    'http://qr.dhlottery.co.kr/?v=1243q080912162345n000000000000n000000000000n000000000000n0000000000001216357458145401';

  it('사지 않은 슬롯(번호가 전부 0)은 건너뛴다', () => {
    const parsed = parseTicketQr(REAL_ONE_GAME);
    expect(parsed?.round).toBe(1243);
    expect(parsed?.games).toHaveLength(1);
    expect(parsed?.games[0].numbers).toEqual([8, 9, 12, 16, 23, 45]);
  });

  it('빈 슬롯만 있고 산 게임이 없으면 읽지 않는다', () => {
    expect(parseTicketQr('http://qr.dhlottery.co.kr/?v=1243n000000000000n000000000000')).toBeNull();
  });

  it('네 자리로 0 을 채운 회차를 읽는다', () => {
    const parsed = parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr&v=0843m192130333442');
    expect(parsed?.round).toBe(843);
  });

  it('구분문자로 선택방식을 읽는다', () => {
    const parsed = parseTicketQr('http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145s020304050607');
    expect(parsed?.games.map((game) => game.mode)).toEqual([
      PickMode.AUTO,
      PickMode.MANUAL,
      PickMode.SEMI_AUTO,
    ]);
  });

  it('로또 QR 이 아니면 null', () => {
    expect(parseTicketQr('https://example.com')).toBeNull();
    expect(parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr')).toBeNull();
    expect(parseTicketQr('http://m.dhlottery.co.kr/?v=1157m0718')).toBeNull();
  });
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

describe('isSellableRound', () => {
  const now = new Date('2026-08-10T00:00:00Z');

  it('판매 중인 회차와 과거 회차는 살 수 있다', () => {
    expect(isSellableRound(currentRound(now), now)).toBe(true);
    expect(isSellableRound(1, now)).toBe(true);
  });

  it('아직 판매되지 않은 미래 회차는 살 수 없다', () => {
    expect(isSellableRound(currentRound(now) + 1, now)).toBe(false);
  });

  it('1회 미만은 회차가 아니다', () => {
    expect(isSellableRound(0, now)).toBe(false);
  });
});

describe('latestDrawnRound', () => {
  it('판매 중인 회차가 아직 추첨 전이면 직전 회차', () => {
    const now = new Date('2026-08-12T00:00:00Z');
    expect(latestDrawnRound(now)).toBe(currentRound(now) - 1);
  });

  it('추첨 직후에는 방금 추첨한 회차', () => {
    const now = new Date('2026-08-08T12:00:00Z');
    expect(latestDrawnRound(now)).toBe(currentRound(now));
  });
});

describe('timeUntilDraw', () => {
  it('추첨까지 남은 일·시·분·초를 쪼개 준다', () => {
    const round = 1237;
    const target = drawAt(round).getTime();
    const now = new Date(
      target - (3 * 24 * 60 * 60 * 1000 + 5 * 60 * 60 * 1000 + 20 * 60 * 1000 + 9 * 1000),
    );
    expect(timeUntilDraw(round, now)).toEqual({ days: 3, hours: 5, minutes: 20, seconds: 9 });
  });

  it('추첨 시각이 지났으면 전부 0', () => {
    const round = 1237;
    const afterDraw = new Date(drawAt(round).getTime() + 60 * 1000);
    expect(timeUntilDraw(round, afterDraw)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });

  it('한 시간 미만이면 분·초만 남는다', () => {
    const round = 1237;
    const soon = new Date(drawAt(round).getTime() - (25 * 60 * 1000 + 30 * 1000));
    expect(timeUntilDraw(round, soon)).toEqual({ days: 0, hours: 0, minutes: 25, seconds: 30 });
  });
});

describe('daysUntilDraw', () => {
  it('추첨일 당일은 0', () => {
    const round = 1237;
    expect(daysUntilDraw(round, drawAt(round))).toBe(0);
  });

  it('이틀 전이면 2 (시:분이 아니라 날짜로 센다)', () => {
    const round = 1237;
    const twoDaysBefore = new Date(drawAt(round).getTime() - 2 * 24 * 60 * 60 * 1000);
    expect(daysUntilDraw(round, twoDaysBefore)).toBe(2);
  });

  it('이미 추첨한 회차는 0 이하로 내려가지 않는다', () => {
    const round = 1237;
    const afterDraw = new Date(drawAt(round).getTime() + 3 * 24 * 60 * 60 * 1000);
    expect(daysUntilDraw(round, afterDraw)).toBe(0);
  });
});

describe('formatRegisteredDate', () => {
  it('KST 날짜로 표기한다', () => {
    // UTC 로는 8월 9일이지만 KST 로는 8월 10일이다
    expect(formatRegisteredDate('2026-08-09T20:00:00.000Z')).toBe('8월 10일');
  });
});

describe('toCelebrationLevel', () => {
  it('1등만 전면 연출', () => expect(toCelebrationLevel(Rank.FIRST)).toBe(CelebrationLevel.GRAND));
  it('2등은 절반 강도', () => expect(toCelebrationLevel(Rank.SECOND)).toBe(CelebrationLevel.BIG));
  it('3등은 은은하게', () => expect(toCelebrationLevel(Rank.THIRD)).toBe(CelebrationLevel.QUIET));
  it('4·5등은 담담하게', () => {
    expect(toCelebrationLevel(Rank.FOURTH)).toBe(CelebrationLevel.PLAIN);
    expect(toCelebrationLevel(Rank.FIFTH)).toBe(CelebrationLevel.PLAIN);
  });
});
