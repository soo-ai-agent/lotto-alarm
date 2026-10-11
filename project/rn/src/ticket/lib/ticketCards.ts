import { isHighlightRank, judgeGame } from '../../common/lib/lottoRules';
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
}

export interface TicketCardView {
  id: string;
  meta: string;
  gameCountLabel: string;
  games: TicketCardGame[];
}

export function toTicketCards(tickets: Ticket[], drawState: DrawState): TicketCardView[] {
  const cards: TicketCardView[] = [];
  for (const ticket of tickets) {
    cards.push({
      id: ticket.id,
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
    return { ...game, mutedNumbers: [], badge };
  }
  if (drawState.status === DrawStatus.WAITING) {
    const badge: GameBadge = { kind: GameBadgeKind.WAITING, text: DrawResultMessages.WAITING_DRAW };
    return { ...game, mutedNumbers: [], badge };
  }
  const verdict: GameVerdict = judgeGame(game.numbers, drawState.draw);
  return { ...game, mutedNumbers: toMutedNumbers(game.numbers, verdict), badge: toBadge(verdict) };
}

/** 맞힌 볼은 낙첨 게임에서도 제 색을 남긴다 — 못 맞힌 번호만 회색으로 칠한다 */
function toMutedNumbers(numbers: number[], verdict: GameVerdict): number[] {
  return numbers.filter((number) => !verdict.matched.includes(number));
}

function toBadgeKind(rank: Rank): GameBadgeKind {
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
  return { kind, text: fillMessage(LottoMessages.RANK, { rank: verdict.rank }) };
}
