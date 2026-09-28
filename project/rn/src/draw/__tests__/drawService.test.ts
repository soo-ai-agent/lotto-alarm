import { CheckRoundResult } from '../../common/enums/results';
import { fetchDraw } from '../services/drawService';
import { ServiceError } from '../../common/services/ServiceError';
import { currentRound } from '../../common/lib/round';

const successBody = {
  resultCode: null,
  resultMessage: null,
  data: {
    list: [
      {
        ltEpsd: 1156,
        ltRflYmd: 20260801,
        tm1WnNo: 8, tm2WnNo: 13, tm3WnNo: 21, tm4WnNo: 29, tm5WnNo: 35, tm6WnNo: 42,
        bnsWnNo: 4,
        rnk1WnAmt: 2441919375, rnk2WnAmt: 53295860, rnk3WnAmt: 1328049,
      },
    ],
  },
};

/** 추첨 전이거나 없는 회차 — 서버는 실패가 아니라 빈 목록으로 답한다 */
const emptyBody = { resultCode: null, resultMessage: null, data: { list: [] } };

function mockFetch(response: { ok: boolean; json?: unknown }): void {
  // 전역 fetch 는 런타임이 주입하므로 테스트에서만 대체한다
  (globalThis as { fetch: unknown }).fetch = jest.fn().mockResolvedValue({
    ok: response.ok,
    status: response.ok ? 200 : 500,
    json: async () => response.json,
  });
}

describe('fetchDraw', () => {
  it('성공하면 도메인 타입으로 변환한다', async () => {
    mockFetch({ ok: true, json: successBody });
    const outcome = await fetchDraw(1156);
    expect(outcome.result).toBe(CheckRoundResult.OK);
    expect(outcome.draw?.numbers).toEqual([8, 13, 21, 29, 35, 42]);
    expect(outcome.draw?.bonus).toBe(4);
    // 서버는 20260801 로 준다
    expect(outcome.draw?.drawDate).toBe('2026-08-01');
  });

  it('추첨일이 지났는데 결과가 비어 있으면 NOT_DRAWN_YET', async () => {
    mockFetch({ ok: true, json: emptyBody });
    const outcome = await fetchDraw(1156);
    expect(outcome.result).toBe(CheckRoundResult.NOT_DRAWN_YET);
    expect(outcome.draw).toBeNull();
  });

  it('주변 회차가 함께 오면 요청한 회차를 골라낸다', async () => {
    const [requested] = successBody.data.list;
    const newer = { ...requested, ltEpsd: 1157, ltRflYmd: 20260808, tm1WnNo: 1 };
    mockFetch({ ok: true, json: { ...successBody, data: { list: [newer, requested] } } });
    const outcome = await fetchDraw(1156);
    expect(outcome.draw?.round).toBe(1156);
    expect(outcome.draw?.numbers).toEqual([8, 13, 21, 29, 35, 42]);
  });

  it('추첨 전 회차는 조회하지 않는다', async () => {
    mockFetch({ ok: true, json: successBody });
    const outcome = await fetchDraw(currentRound() + 1);
    expect(outcome.result).toBe(CheckRoundResult.NOT_DRAWN_YET);
    expect(outcome.draw).toBeNull();
  });

  it('통신 실패는 ServiceError', async () => {
    mockFetch({ ok: false });
    await expect(fetchDraw(1156)).rejects.toBeInstanceOf(ServiceError);
  });
});
