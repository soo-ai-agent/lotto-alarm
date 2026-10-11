import { judgeTicket } from '../../common/lib/lottoRules';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { SelectedTicketMessages } from '../enums/messages';
import type { DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

// 당첨 금액은 홈 헤드라인이 말하고 등수는 카드 배지가 말한다 — 카드 아래에는 지급기한만 남긴다
export interface TicketResult {
  /** 동행복권 QR 결과 화면처럼 당첨됐을 때만 지급기한을 알린다. 아니면 빈 문자열 */
  claimNotice: string;
}

export const NO_TICKET_RESULT: TicketResult = { claimNotice: '' };

export function toTicketResult(ticket: Ticket, drawState: DrawState): TicketResult {
  if (drawState.status !== DrawStatus.DRAWN) {
    return NO_TICKET_RESULT;
  }
  const verdict: TicketVerdict = judgeTicket(ticket, drawState.draw);
  if (verdict.bestRank === Rank.NONE) {
    return NO_TICKET_RESULT;
  }
  return { claimNotice: SelectedTicketMessages.CLAIM_DEADLINE };
}
