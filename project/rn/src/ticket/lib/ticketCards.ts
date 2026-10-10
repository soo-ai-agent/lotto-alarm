import { formatWon, isHighlightRank, judgeGame } from '../../common/lib/lottoRules';
import { formatRegisteredDate } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { DrawStatus, GameLabel, PickMode, Rank } from '../../common/enums/lotto';
import { LottoMessages } from '../../common/enums/messages';
import { DrawResultMessages } from '../../draw/enums/messages';
import { TicketCardMessages, TicketSourceMessages } from '../enums/messages';
import { GameBadgeKind } from '../enums/ticketCard';
import type { DrawState, Game, GameVerdict, Ticket } from '../../common/types/lotto';

export interface GameBadge {
  kind: GameBadgeKind;
  text: string;
}

export interface TicketCardGame {
  label: GameLabel;
  mode: PickMode;
  numbers: number[];
  mutedNumbers: number[];
  badge: GameBadge;
  /** 추첨 결과를 모르면 빈 문자열 */
  matchLabel: string;
}

export interface TicketCardView {
  id: string;
  /** 한 화면에 용지가 한 장뿐이면 순번을 적지 않아 빈 문자열 */
  orderLabel: string;
  meta: string;
  gameCountLabel: string;
  games: TicketCardGame[];
}

export function toTicketCards(tickets: Ticket[], drawState: DrawState): TicketCardView[] {
  const cards: TicketCardView[] = [];
  for (const [index, ticket] of tickets.entries()) {
    let orderLabel: string = '';
    if (tickets.length > 1) {
      orderLabel = fillMessage(TicketCardMessages.ORDER, { order: index + 1 });
    }
    cards.push({
      id: ticket.id,
      orderLabel,
      meta: fillMessage(TicketCardMessages.META, {
        source: TicketSourceMessages[ticket.source],
        registeredDate: formatRegisteredDate(ticket.registeredAt),
      }),
      gameCountLabel: fillMessage(TicketCardMessages.GAME_COUNT, { count: ticket.games.length }),
      games: ticket.games.map((game) => toCardGame(game, drawState)),
    });
  }
  return cards;
}

function toCardGame(game: Game, drawState: DrawState): TicketCardGame {
  if (drawState.status === DrawStatus.CHECKING) {
    const badge: GameBadge = { kind: GameBadgeKind.CHECKING, text: DrawResultMessages.CHECKING_ROW };
    return { ...game, mutedNumbers: [], badge, matchLabel: '' };
  }
  if (drawState.status === DrawStatus.WAITING) {
    const badge: GameBadge = { kind: GameBadgeKind.WAITING, text: DrawResultMessages.WAITING_DRAW };
    return { ...game, mutedNumbers: [], badge, matchLabel: '' };
  }
  const verdict: GameVerdict = judgeGame(game.numbers, drawState.draw);
  return {
    ...game,
    mutedNumbers: toMutedNumbers(game.numbers, verdict),
    badge: toBadge(verdict),
    matchLabel: toMatchLabel(verdict),
  };
}

/** 맞힌 볼은 낙첨 게임에서도 제 색을 남긴다 — 못 맞힌 번호만 회색으로 칠한다 */
export function toMutedNumbers(numbers: number[], verdict: GameVerdict): number[] {
  return numbers.filter((number) => !verdict.matched.includes(number));
}

export function toBadgeKind(rank: Rank): GameBadgeKind {
  if (rank === Rank.NONE) {
    return GameBadgeKind.NO_MATCH;
  }
  if (isHighlightRank(rank)) {
    return GameBadgeKind.TOP_PRIZE;
  }
  return GameBadgeKind.PRIZE;
}

function toBadge(verdict: GameVerdict): GameBadge {
  const kind: GameBadgeKind = toBadgeKind(verdict.rank);
  if (verdict.rank === Rank.NONE) {
    return { kind, text: DrawResultMessages.NO_MATCH };
  }
  if (verdict.fixedPrize > 0) {
    const prize: string = formatWon(verdict.fixedPrize);
    return { kind, text: fillMessage(TicketCardMessages.PRIZE, { rank: verdict.rank, prize }) };
  }
  return { kind, text: fillMessage(LottoMessages.RANK, { rank: verdict.rank }) };
}

/** 2등은 matched 에 보너스 번호가 들어 있다 — 본번호 개수와 보너스를 나눠 적는다 */
function toMatchLabel(verdict: GameVerdict): string {
  if (verdict.matched.length === 0) {
    return '';
  }
  if (verdict.rank === Rank.SECOND) {
    return fillMessage(TicketCardMessages.MATCH_WITH_BONUS, { count: verdict.matched.length - 1 });
  }
  return fillMessage(TicketCardMessages.MATCH_COUNT, { count: verdict.matched.length });
}
