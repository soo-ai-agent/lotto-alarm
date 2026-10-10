import { countGames, judgeGame } from '../../common/lib/lottoRules';
import { formatRegisteredDate } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { toBadgeKind, toMutedNumbers, type GameBadge } from '../../ticket/lib/ticketCards';
import { DrawStatus, Rank, type GameLabel, type PickMode } from '../../common/enums/lotto';
import { GameBadgeKind } from '../../ticket/enums/ticketCard';
import { DrawResultMessages } from '../../draw/enums/messages';
import { LottoMessages } from '../../common/enums/messages';
import { CurrentTicketsMessages } from '../../ticket/enums/messages';
import { HomeMessages } from '../enums/messages';
import type { DrawState, Game, GameVerdict, Ticket } from '../../common/types/lotto';

export const HOME_GAME_LIMIT: number = 5;

export interface HomeGameRow {
  label: GameLabel;
  mode: PickMode;
  numbers: number[];
  mutedNumbers: number[];
  /** 추첨 전에는 결과가 없어 text 가 빈 문자열 */
  badge: GameBadge;
}

export interface HomeTicketGroup {
  id: string;
  /** 용지가 한 장뿐이면 어느 용지인지 가를 필요가 없어 빈 문자열 */
  title: string;
  rows: HomeGameRow[];
}

export interface PurchasedTicketsLabels {
  summary: string;
  summaryDetail: string;
  groups: HomeTicketGroup[];
  /** 홈에 다 담기지 않아 접은 게임이 있을 때만 있고, 아니면 빈 문자열 */
  moreGamesLabel: string;
}

interface RankedRow {
  row: HomeGameRow;
  sortKey: number;
}

interface RankedGroup {
  group: HomeTicketGroup;
  rankedRows: RankedRow[];
  sortKey: number;
}

/** 낙첨·추첨 전은 당첨 게임 뒤에 선다 */
const UNRANKED_SORT_KEY: number = Rank.FIFTH + 1;

export function toPurchasedTicketsLabels(tickets: Ticket[], drawState: DrawState): PurchasedTicketsLabels {
  const gameCount: number = countGames(tickets);
  const rankedGroups: RankedGroup[] = [];
  for (const [index, ticket] of tickets.entries()) {
    rankedGroups.push(toRankedGroup(ticket, index, tickets.length, drawState));
  }
  rankedGroups.sort((left, right) => left.sortKey - right.sortKey);

  let moreGamesLabel: string = '';
  if (gameCount > HOME_GAME_LIMIT) {
    moreGamesLabel = fillMessage(CurrentTicketsMessages.OPEN, { gameCount });
  }
  return {
    ...toSummary(tickets.length, gameCount, rankedGroups, drawState),
    groups: trimToLimit(rankedGroups),
    moreGamesLabel,
  };
}

function toRankedGroup(ticket: Ticket, index: number, ticketCount: number, drawState: DrawState): RankedGroup {
  const rankedRows: RankedRow[] = [];
  for (const game of ticket.games) {
    rankedRows.push(toRankedRow(game, drawState));
  }
  rankedRows.sort((left, right) => left.sortKey - right.sortKey);

  let title: string = '';
  if (ticketCount > 1) {
    const registeredDate: string = formatRegisteredDate(ticket.registeredAt);
    title = fillMessage(HomeMessages.TICKET_GROUP, { order: index + 1, registeredDate });
  }
  const group: HomeTicketGroup = { id: ticket.id, title, rows: [] };
  return { group, rankedRows, sortKey: rankedRows[0].sortKey };
}

function toRankedRow(game: Game, drawState: DrawState): RankedRow {
  const base: Pick<HomeGameRow, 'label' | 'mode' | 'numbers'> = {
    label: game.label, mode: game.mode, numbers: game.numbers
  };
  if (drawState.status === DrawStatus.CHECKING) {
    const badge: GameBadge = { kind: GameBadgeKind.CHECKING, text: DrawResultMessages.CHECKING_ROW };
    return { row: { ...base, mutedNumbers: [], badge }, sortKey: UNRANKED_SORT_KEY };
  }
  if (drawState.status === DrawStatus.WAITING) {
    const badge: GameBadge = { kind: GameBadgeKind.WAITING, text: '' };
    return { row: { ...base, mutedNumbers: [], badge }, sortKey: UNRANKED_SORT_KEY };
  }
  const verdict: GameVerdict = judgeGame(game.numbers, drawState.draw);
  let text: string = DrawResultMessages.NO_MATCH;
  let sortKey: number = UNRANKED_SORT_KEY;
  if (verdict.rank !== Rank.NONE) {
    text = fillMessage(LottoMessages.RANK, { rank: verdict.rank });
    sortKey = verdict.rank;
  }
  const badge: GameBadge = { kind: toBadgeKind(verdict.rank), text };
  return { row: { ...base, mutedNumbers: toMutedNumbers(game.numbers, verdict), badge }, sortKey };
}

function trimToLimit(rankedGroups: RankedGroup[]): HomeTicketGroup[] {
  const groups: HomeTicketGroup[] = [];
  let remaining: number = HOME_GAME_LIMIT;
  for (const { group, rankedRows } of rankedGroups) {
    if (remaining === 0) {
      break;
    }
    const rows: HomeGameRow[] = [];
    for (const { row } of rankedRows.slice(0, remaining)) {
      rows.push(row);
    }
    remaining -= rows.length;
    groups.push({ ...group, rows });
  }
  return groups;
}

function toSummary(
  ticketCount: number,
  gameCount: number,
  rankedGroups: RankedGroup[],
  drawState: DrawState,
): Pick<PurchasedTicketsLabels, 'summary' | 'summaryDetail'> {
  const countSummary: string = fillMessage(HomeMessages.SUMMARY_COUNT, { ticketCount, gameCount });
  if (drawState.status === DrawStatus.CHECKING) {
    return { summary: countSummary, summaryDetail: HomeMessages.SUMMARY_CHECKING };
  }
  if (drawState.status === DrawStatus.WAITING) {
    return { summary: countSummary, summaryDetail: HomeMessages.SUMMARY_WAITING };
  }
  let winCount: number = 0;
  for (const { rankedRows } of rankedGroups) {
    for (const { sortKey } of rankedRows) {
      if (sortKey !== UNRANKED_SORT_KEY) {
        winCount += 1;
      }
    }
  }
  if (winCount === 0) {
    return { summary: countSummary, summaryDetail: HomeMessages.SUMMARY_NO_WIN };
  }
  const bestRank: number = rankedGroups[0].sortKey;
  return {
    summary: fillMessage(HomeMessages.SUMMARY_WON, { winCount }),
    summaryDetail: fillMessage(HomeMessages.SUMMARY_WON_DETAIL, { gameCount, rank: bestRank }),
  };
}
