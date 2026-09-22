import { requestDraw } from '../api/draw';
import { readDraws, upsertDraws } from '../api/drawStorage';
import { isDrawn } from '../../common/lib/round';
import { CheckRoundResult, ErrorLevel } from '../../common/enums/results';
import { DrawResultMessages } from '../enums/messages';
import { ServiceError } from '../../common/services/ServiceError';
import type { Draw, DrawByRound } from '../../common/types/lotto';

/** 상태코드 분기와 업무 규칙은 이 계층에만 있다 */

/** 내장 DB 에 쌓인 조회 결과. 아직 조회하지 않은 회차는 없다 */
export function loadDraws(): Promise<DrawByRound> {
  return readDraws();
}

export function saveDraws(draws: DrawByRound): Promise<void> {
  return upsertDraws(Object.values(draws));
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
  let body: Awaited<ReturnType<typeof requestDraw>>['body'];
  try {
    const response = await requestDraw(round);
    status = response.status;
    body = response.body;
  } catch (cause) {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED, ErrorLevel.INLINE, cause);
  }

  if (status !== 200 || body === null) {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED, ErrorLevel.INLINE);
  }

  // 추첨 전이거나 없는 회차면 목록이 비어 온다 — 실패가 아니다
  const [item] = body.data.list;
  if (item === undefined) {
    return { result: CheckRoundResult.NOT_DRAWN_YET, draw: null };
  }

  return {
    result: CheckRoundResult.OK,
    draw: {
      round: item.ltEpsd,
      drawDate: toDrawDate(item.ltRflYmd),
      bonus: item.bnsWnNo,
      numbers: [item.tm1WnNo, item.tm2WnNo, item.tm3WnNo, item.tm4WnNo, item.tm5WnNo, item.tm6WnNo],
    },
  };
}

/** 서버는 추첨일을 `20260808` 숫자로 준다. 도메인은 `2026-08-08` 을 쓴다 */
function toDrawDate(ltRflYmd: number): string {
  const digits = String(ltRflYmd);
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
}
