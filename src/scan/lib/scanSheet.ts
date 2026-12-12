import { formatDrawDate, formatRegisteredDate, isDrawn } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { TicketSourceMessages } from '../../ticket/enums/messages';
import { ScanConfirmMessages, ScanDuplicatedMessages } from '../enums/messages';
import type { ParsedTicket } from '../../ticket/lib/ticketQr';
import type { Ticket } from '../../common/types/lotto';

/** 이미 추첨한 회차의 용지면 저장하자마자 결과를 본다고 덧붙인다 */
export function toConfirmMeta(scanned: ParsedTicket, now: Date): string {
  let template: ScanConfirmMessages = ScanConfirmMessages.META;
  if (isDrawn(scanned.round, now)) {
    template = ScanConfirmMessages.META_DRAWN;
  }
  return fillMessage(template, { drawDate: formatDrawDate(scanned.round), gameCount: scanned.games.length });
}

export function toDuplicatedMeta(duplicated: Ticket): string {
  return fillMessage(ScanDuplicatedMessages.META, {
    round: duplicated.round,
    registeredDate: formatRegisteredDate(duplicated.registeredAt),
    source: TicketSourceMessages[duplicated.source],
  });
}
