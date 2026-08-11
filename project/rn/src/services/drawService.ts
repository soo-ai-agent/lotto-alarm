import { requestLottoNumber } from '../api/draw';
import { readDraws, writeDraws } from '../api/ticketStorage';
import { isDrawn } from '../lib/round';
import { SEED_DRAWS } from '../lib/seedDraws';
import { CheckRoundResult, ErrorLevel } from '../enums/results';
import { DrawResultMessages } from '../enums/messages';
import { ServiceError } from './ServiceError';
import type { Draw, DrawByRound } from '../types/lotto';

/** 상태코드 분기와 업무 규칙은 이 계층에만 있다 */

/** 심어 둔 회차 위에 저장된 조회 결과를 덮는다 — 조회 없이도 아는 회차가 있다 */
export async function loadDraws(): Promise<DrawByRound> {
  return { ...SEED_DRAWS, ...(await readDraws()) };
}

export function saveDraws(draws: DrawByRound): Promise<void> {
  return writeDraws(draws);
}

export interface FetchDrawOutcome {
  result: CheckRoundResult;
  /** NOT_DRAWN_YET 이면 결과가 없다 */
  draw: Draw | null;
}

/** 추첨 전이면 NOT_DRAWN_YET, 통신·응답 실패는 ServiceError */
export async function fetchDraw(round: number): Promise<FetchDrawOutcome> {
  if (!isDrawn(round)) {
    return { result: CheckRoundResult.NOT_DRAWN_YET, draw: null };
  }

  let status: number;
  let body: Awaited<ReturnType<typeof requestLottoNumber>>['body'];
  try {
    const response = await requestLottoNumber(round);
    status = response.status;
    body = response.body;
  } catch (cause) {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED, ErrorLevel.INLINE, cause);
  }

  if (status !== 200 || body === null) {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED, ErrorLevel.INLINE);
  }
  if (body.returnValue !== 'success') {
    return { result: CheckRoundResult.NOT_DRAWN_YET, draw: null };
  }

  return {
    result: CheckRoundResult.OK,
    draw: {
      round: body.drwNo,
      drawDate: body.drwNoDate,
      bonus: body.bnusNo,
      numbers: [body.drwtNo1, body.drwtNo2, body.drwtNo3, body.drwtNo4, body.drwtNo5, body.drwtNo6],
    },
  };
}
