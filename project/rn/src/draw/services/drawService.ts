import { requestDraw } from '../api/draw';
import { readDraws, upsertDraws } from '../api/drawStorage';
import { isDrawn } from '../../common/lib/round';
import { CheckRoundResult, ErrorLevel } from '../../common/enums/results';
import { DrawResultMessages } from '../enums/messages';
import { ServiceError } from '../../common/services/ServiceError';
import type { Draw, DrawByRound } from '../../common/types/lotto';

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

function toDrawDate(ltRflYmd: number): string {
  const digits = String(ltRflYmd);
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
}
