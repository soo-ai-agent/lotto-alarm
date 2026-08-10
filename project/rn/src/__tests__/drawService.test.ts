import { CheckRoundResult } from '../enums/results';
import { fetchDraw } from '../services/drawService';
import { ServiceError } from '../services/ServiceError';
import { currentRound } from '../lib/round';

const successBody = {
  returnValue: 'success' as const,
  drwNo: 1156,
  drwNoDate: '2026-08-01',
  bnusNo: 4,
  drwtNo1: 8, drwtNo2: 13, drwtNo3: 21, drwtNo4: 29, drwtNo5: 35, drwtNo6: 42,
};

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
