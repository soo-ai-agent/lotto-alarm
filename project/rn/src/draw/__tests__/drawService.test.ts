import { CheckRoundResult } from '../../common/enums/results';
import { fetchDraw, toRoundsToFetch } from '../services/drawService';
import { Rank } from '../../common/enums/lotto';
import { ServiceError } from '../../common/services/ServiceError';
import { currentRound } from '../../common/lib/round';
import type { Lt645DrawItem, Lt645Response } from '../types/draw';
import type { FetchDrawOutcome } from '../services/drawService';
import type { Draw } from '../../common/types/lotto';

const successBody: Lt645Response = {
  data: {
    list: [
      {
        ltEpsd: 1156,
        ltRflYmd: 20260801,
        tm1WnNo: 8, tm2WnNo: 13, tm3WnNo: 21, tm4WnNo: 29, tm5WnNo: 35, tm6WnNo: 42,
        bnsWnNo: 4,
        rnk1WnAmt: 2592525282, rnk2WnAmt: 45087397, rnk3WnAmt: 1443902, rnk4WnAmt: 50000, rnk5WnAmt: 5000,
        rnk1WnNope: 11, rnk2WnNope: 87, rnk3WnNope: 2904, rnk4WnNope: 146512, rnk5WnNope: 2439186,
      },
    ],
  },
};

/** 추첨 전이거나 없는 회차 — 서버는 실패가 아니라 빈 목록으로 답한다 */
const emptyBody: Lt645Response = { data: { list: [] } };

function mockFetch(body: Lt645Response | null): void {
  let status: number = 200;
  if (body === null) {
    status = 500;
  }
  globalThis.fetch = jest.fn().mockResolvedValue({
    ok: body !== null,
    status,
    json: async () => body,
  });
}

describe('fetchDraw', () => {
  it('성공하면 도메인 타입으로 변환한다', async () => {
    mockFetch(successBody);
    const outcome: FetchDrawOutcome = await fetchDraw(1156);
    expect(outcome).toEqual({
      result: CheckRoundResult.OK,
      draw: {
        round: 1156, numbers: [8, 13, 21, 29, 35, 42], bonus: 4, drawDate: '2026-08-01',
        prizeByRank: {
          [Rank.NONE]: 0, [Rank.FIRST]: 2592525282, [Rank.SECOND]: 45087397, [Rank.THIRD]: 1443902,
          [Rank.FOURTH]: 50000, [Rank.FIFTH]: 5000,
        },
        winnerCountByRank: {
          [Rank.NONE]: 0, [Rank.FIRST]: 11, [Rank.SECOND]: 87, [Rank.THIRD]: 2904, [Rank.FOURTH]: 146512,
          [Rank.FIFTH]: 2439186,
        },
      },
    });
  });

  it('추첨일이 지났는데 결과가 비어 있으면 NOT_DRAWN_YET', async () => {
    mockFetch(emptyBody);
    const outcome: FetchDrawOutcome = await fetchDraw(1156);
    expect(outcome).toEqual({ result: CheckRoundResult.NOT_DRAWN_YET });
  });

  it('주변 회차가 함께 오면 요청한 회차를 골라낸다', async () => {
    const [requested] = successBody.data.list;
    const newer: Lt645DrawItem = { ...requested, ltEpsd: 1157, ltRflYmd: 20260808, tm1WnNo: 1 };
    mockFetch({ ...successBody, data: { list: [newer, requested] } });
    const outcome: FetchDrawOutcome = await fetchDraw(1156);
    expect(outcome).toMatchObject({ draw: { round: 1156, numbers: [8, 13, 21, 29, 35, 42] } });
  });

  it('추첨 전 회차는 조회하지 않는다', async () => {
    mockFetch(successBody);
    const outcome: FetchDrawOutcome = await fetchDraw(currentRound() + 1);
    expect(outcome).toEqual({ result: CheckRoundResult.NOT_DRAWN_YET });
  });

  it('통신 실패는 ServiceError', async () => {
    mockFetch(null);
    await expect(fetchDraw(1156)).rejects.toBeInstanceOf(ServiceError);
  });
});

describe('toRoundsToFetch', () => {
  it('당첨번호는 있지만 당첨금이 집계 전이던 회차는 다시 받는다', () => {
    const announced: Draw = {
      round: 1156, numbers: [8, 13, 21, 29, 35, 42], bonus: 4, drawDate: '2026-08-01',
      prizeByRank: {
        [Rank.NONE]: 0, [Rank.FIRST]: 1, [Rank.SECOND]: 1, [Rank.THIRD]: 1, [Rank.FOURTH]: 50000, [Rank.FIFTH]: 5000,
      },
      winnerCountByRank: {
        [Rank.NONE]: 0, [Rank.FIRST]: 1, [Rank.SECOND]: 1, [Rank.THIRD]: 1, [Rank.FOURTH]: 1, [Rank.FIFTH]: 1,
      },
    };
    const unannounced: Draw = { ...announced, round: 1157, prizeByRank: { ...announced.prizeByRank, [Rank.FIFTH]: 0 } };
    expect(toRoundsToFetch([1156, 1157, 1158], { 1156: announced, 1157: unannounced })).toEqual([1157, 1158]);
  });
});
