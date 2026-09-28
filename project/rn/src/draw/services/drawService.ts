import { requestDraw } from '../api/draw';
import { insertDraws, readDraws } from '../api/drawStorage';
import { isDrawn } from '../../common/lib/round';
import { CheckRoundResult, ErrorLevel } from '../../common/enums/results';
import { DrawResultMessages } from '../enums/messages';
import { ServiceError } from '../../common/services/ServiceError';
import type { Draw, DrawByRound } from '../../common/types/lotto';

export function loadDraws(): Promise<DrawByRound> {
  return readDraws();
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

  // 서버는 요청한 회차 하나가 아니라 그 주변 10회차를 최신순으로 준다
  const item = body.data.list.find((candidate) => candidate.ltEpsd === round);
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

export interface CollectDrawsOutcome {
  /** 저장돼 있던 것 + 이번에 받아온 것 */
  draws: DrawByRound;
  /** 저장돼 있지 않아 이번에 조회를 시도한 회차 */
  pendingRounds: number[];
  /** 통신·응답 실패로 받지 못한 회차 */
  failedRounds: number[];
  /** 실패가 있을 때만 채운다 — 화면이 인라인으로 그린다 */
  errorMessage: string | null;
}

/**
 * 저장돼 있으면 그대로 쓰고, 없으면 받아와 저장한다.
 * 한 번 확정된 회차를 다시 조회하지 않는 규칙은 여기 한 곳에만 있다.
 */
export async function loadOrFetchDraws(rounds: number[]): Promise<CollectDrawsOutcome> {
  const known = await readDraws();
  const pending = rounds.filter((round) => known[round] === undefined);
  const fetched: Draw[] = [];
  const failedRounds: number[] = [];

  for (const round of pending) {
    try {
      const outcome = await fetchDraw(round);
      if (outcome.result === CheckRoundResult.OK && outcome.draw !== null) {
        fetched.push(outcome.draw);
      }
    } catch {
      failedRounds.push(round);
    }
  }

  if (fetched.length > 0) {
    await insertDraws(fetched);
  }

  const draws: DrawByRound = { ...known };
  for (const draw of fetched) {
    draws[draw.round] = draw;
  }
  return {
    draws,
    pendingRounds: pending,
    failedRounds,
    errorMessage: failedRounds.length > 0 ? DrawResultMessages.FETCH_FAILED : null,
  };
}

function toDrawDate(ltRflYmd: number): string {
  const digits = String(ltRflYmd);
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
}
