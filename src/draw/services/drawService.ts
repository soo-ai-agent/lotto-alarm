import { requestDraw } from '../api/draw';
import { insertDraws, readDraws } from '../storage/drawStorage';
import { isDrawn } from '../../common/lib/round';
import { hasWinnerCounts, isPrizeAnnounced } from '../../common/lib/lottoRules';
import { Rank } from '../../common/enums/lotto';
import { CheckRoundResult } from '../../common/enums/results';
import { DrawResultMessages } from '../enums/messages';
import { ServiceError } from '../../common/services/ServiceError';
import type { ApiResult } from '../../common/lib/apiClient';
import type { Lt645DrawItem, Lt645Response } from '../types/draw';
import type { Draw, DrawByRound } from '../../common/types/lotto';

export function loadDraws(): Promise<DrawByRound> {
  return readDraws();
}

export type FetchDrawOutcome =
  | { result: CheckRoundResult.OK; draw: Draw }
  | { result: CheckRoundResult.NOT_DRAWN_YET };

export async function fetchDraw(round: number): Promise<FetchDrawOutcome> {
  if (!isDrawn(round)) {
    return { result: CheckRoundResult.NOT_DRAWN_YET };
  }

  let response: ApiResult<Lt645Response>;
  try {
    response = await requestDraw(round);
  } catch {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED);
  }
  if (!response.ok) {
    throw new ServiceError(DrawResultMessages.FETCH_FAILED);
  }

  // 서버는 요청한 회차 하나가 아니라 그 주변 10회차를 최신순으로 준다
  const item: Lt645DrawItem | undefined = response.body.data.list.find((candidate) => candidate.ltEpsd === round);
  if (item === undefined) {
    return { result: CheckRoundResult.NOT_DRAWN_YET };
  }

  return {
    result: CheckRoundResult.OK,
    draw: {
      round: item.ltEpsd,
      drawDate: toDrawDate(item.ltRflYmd),
      bonus: item.bnsWnNo,
      numbers: [item.tm1WnNo, item.tm2WnNo, item.tm3WnNo, item.tm4WnNo, item.tm5WnNo, item.tm6WnNo],
      prizeByRank: {
        [Rank.NONE]: 0,
        [Rank.FIRST]: item.rnk1WnAmt,
        [Rank.SECOND]: item.rnk2WnAmt,
        [Rank.THIRD]: item.rnk3WnAmt,
        [Rank.FOURTH]: item.rnk4WnAmt,
        [Rank.FIFTH]: item.rnk5WnAmt,
      },
      winnerCountByRank: {
        [Rank.NONE]: 0,
        [Rank.FIRST]: item.rnk1WnNope,
        [Rank.SECOND]: item.rnk2WnNope,
        [Rank.THIRD]: item.rnk3WnNope,
        [Rank.FOURTH]: item.rnk4WnNope,
        [Rank.FIFTH]: item.rnk5WnNope,
      },
    },
  };
}

export interface CollectDrawsOutcome {
  draws: DrawByRound;
  /** 당첨번호를 처음 받으려다 실패한 회차. 당첨금만 다시 받다 실패한 회차는 넣지 않는다 — 화면에 보일 것은 이미 있다 */
  failedRounds: number[];
  /** 실패가 없으면 빈 문자열 */
  errorMessage: string;
}

export async function loadOrFetchDraws(rounds: number[]): Promise<CollectDrawsOutcome> {
  const known: DrawByRound = await readDraws();
  const fetched: Draw[] = [];
  const failedRounds: number[] = [];

  for (const round of toRoundsToFetch(rounds, known)) {
    try {
      const outcome: FetchDrawOutcome = await fetchDraw(round);
      if (outcome.result === CheckRoundResult.OK) {
        fetched.push(outcome.draw);
      }
    } catch {
      if (known[round] === undefined) {
        failedRounds.push(round);
      }
    }
  }

  if (fetched.length > 0) {
    await insertDraws(fetched);
  }

  const draws: DrawByRound = { ...known };
  for (const draw of fetched) {
    draws[draw.round] = draw;
  }
  let errorMessage: string = '';
  if (failedRounds.length > 0) {
    errorMessage = DrawResultMessages.FETCH_FAILED;
  }
  return { draws, failedRounds, errorMessage };
}

/** 아직 없는 회차와, 당첨번호는 있지만 당첨금·당첨 게임 수가 비어 있는 회차 */
export function toRoundsToFetch(rounds: number[], known: DrawByRound): number[] {
  const toFetch: number[] = [];
  for (const round of rounds) {
    const draw: Draw | undefined = known[round];
    if (draw === undefined || !isPrizeAnnounced(draw) || !hasWinnerCounts(draw)) {
      toFetch.push(round);
    }
  }
  return toFetch;
}

function toDrawDate(ltRflYmd: number): string {
  const digits: string = String(ltRflYmd);
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
}
