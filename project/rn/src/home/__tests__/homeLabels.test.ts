import { toHeroLabels, type HeroLabels } from '../lib/homeLabels';
import { drawAt } from '../../common/lib/round';
import { DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../../common/enums/lotto';
import type { Draw, DrawState, Ticket } from '../../common/types/lotto';

const waiting: DrawState = { status: DrawStatus.WAITING };
const bought: Ticket[] = [{
  id: 'ticket-1',
  round: 1237,
  registeredAt: '2026-08-10T03:00:00.000Z',
  source: TicketSource.QR,
  games: [{ label: GameLabel.A, mode: PickMode.AUTO, numbers: [1, 2, 3, 4, 5, 6] }],
}];

describe('toHeroLabels', () => {
  it('추첨 전이면 위 줄에 연도까지 적은 추첨일자를 두고 남은 시간을 센다', () => {
    const now: Date = new Date(drawAt(1237).getTime() - 2 * 60 * 60 * 1000);
    const labels: HeroLabels = toHeroLabels({ round: 1237, now, tickets: bought, drawState: waiting });
    expect(labels.label).toBe('추첨일자');
    expect(labels.date).toBe('2026년 8월 15일 (토) 오후 8시 35분');
    expect(labels.headline).toBe('2시간 0분 남음');
    expect(labels.subline).toBe('');
    expect(labels.isUrgent).toBe(false);
  });

  it('1시간 아래로 남으면 분·초로 세고 급하다고 표시한다', () => {
    const now: Date = new Date(drawAt(1237).getTime() - 90 * 1000);
    const labels: HeroLabels = toHeroLabels({ round: 1237, now, tickets: bought, drawState: waiting });
    expect(labels.headline).toBe('1분 30초 남음');
    expect(labels.isUrgent).toBe(true);
  });

  it('추첨 시각이 지났는데 결과가 없으면 0분 0초 대신 추첨 중이라고 말한다', () => {
    const now: Date = new Date(drawAt(1237).getTime() + 60 * 1000);
    const labels: HeroLabels = toHeroLabels({ round: 1237, now, tickets: bought, drawState: waiting });
    expect(labels.label).toBe('추첨일자');
    expect(labels.date).toBe('2026년 8월 15일 (토) 오후 8시 35분');
    expect(labels.headline).toBe('추첨 중이에요');
  });

  it('1~3등 금액이 아직 집계 전이면 등수만 말하고 아래 줄에 집계 중이라고 적는다', () => {
    const pending: Draw = {
      round: 1237, drawDate: '2026-08-15', numbers: [1, 2, 3, 4, 5, 6], bonus: 7,
      prizeByRank: {
        [Rank.NONE]: 0, [Rank.FIRST]: 0, [Rank.SECOND]: 0, [Rank.THIRD]: 0, [Rank.FOURTH]: 0, [Rank.FIFTH]: 0,
      },
    };
    const now: Date = new Date(drawAt(1237).getTime() + 60 * 1000);
    const drawn: DrawState = { status: DrawStatus.DRAWN, draw: pending };
    const labels: HeroLabels = toHeroLabels({ round: 1237, now, tickets: bought, drawState: drawn });
    expect(labels.headline).toBe('1등 당첨됐어요');
    expect(labels.subline).toBe('당첨금 집계 중');
  });

  it('용지를 안 산 회차는 판매 마감일자를 위 줄에 두고 마감까지 남은 시간을 센다', () => {
    const now: Date = new Date(drawAt(1237).getTime() - 3 * 24 * 60 * 60 * 1000);
    const labels: HeroLabels = toHeroLabels({ round: 1237, now, tickets: [], drawState: waiting });
    expect(labels.label).toBe('판매 마감일자');
    expect(labels.date).toBe('2026년 8월 15일 (토) 오후 8시');
    expect(labels.headline).toMatch(/ 남음$/);
    expect(labels.subline).toBe('');
  });
});
