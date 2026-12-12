import { formatPayoutDeadline } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { Rank } from '../../common/enums/lotto';
import { PayoutMessages } from '../enums/messages';

export interface PayoutGuide {
  title: string;
  place: string;
  bring: string;
  deadline: string;
}

/** 등수별 당첨금 지급처 — 동행복권 로또6/45 소개의 '당첨금 지급처' 표 */
export function toPayoutGuide(rank: Rank, round: number): PayoutGuide {
  let place: string = PayoutMessages.PLACE_STORE;
  let bring: string = PayoutMessages.BRING_TICKET;
  if (rank === Rank.SECOND || rank === Rank.THIRD) {
    place = PayoutMessages.PLACE_BRANCH;
    bring = PayoutMessages.BRING_TICKET_AND_ID;
  }
  if (rank === Rank.FIRST) {
    place = PayoutMessages.PLACE_HEAD_OFFICE;
    bring = PayoutMessages.BRING_TICKET_AND_ID;
  }
  return {
    title: fillMessage(PayoutMessages.TITLE, { rank }),
    place,
    bring,
    deadline: fillMessage(PayoutMessages.DEADLINE, { date: formatPayoutDeadline(round) }),
  };
}
