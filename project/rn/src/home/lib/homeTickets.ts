import { judgeTicket } from '../../common/lib/lottoRules';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import type { DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

/** 가장 높은 등수에 당첨된 용지 — 홈이 그 용지 탭을 먼저 연다. 추첨 전이거나 당첨이 없으면 빈 문자열(첫 탭) */
export function toBestTicketId(tickets: Ticket[], drawState: DrawState): string {
  if (drawState.status !== DrawStatus.DRAWN) {
    return '';
  }
  let bestId: string = '';
  let bestRank: Rank = Rank.NONE;
  for (const ticket of tickets) {
    const verdict: TicketVerdict = judgeTicket(ticket, drawState.draw);
    if (verdict.bestRank !== Rank.NONE && (bestRank === Rank.NONE || verdict.bestRank < bestRank)) {
      bestRank = verdict.bestRank;
      bestId = ticket.id;
    }
  }
  return bestId;
}
