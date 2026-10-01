import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { purchasedTicketsStyles } from './PurchasedTickets.styles';
import { TicketGameList } from './TicketGameList';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { HomeMessages } from '../enums/messages';
import type { Draw, Ticket } from '../../common/types/lotto';

interface PurchasedTicketsProps {
  tickets: Ticket[];
  draw: Draw | null;
  status: RoundCheckStatus;
  /** 두 장 이상일 때만 장수를 적는다 */
  countLabel: string | null;
  /** 접힌 게임이 있을 때만 전체 보기 버튼을 둔다 */
  moreGamesLabel: string | null;
  onOpenTicket: (id: string) => void;
  onOpenAll: () => void;
}

export function PurchasedTickets({
  tickets, draw, status, countLabel, moreGamesLabel, onOpenTicket, onOpenAll,
}: PurchasedTicketsProps): React.ReactElement {
  const styles = useStyles(purchasedTicketsStyles);

  return (
    <>
      <View style={styles.purchasedTicketsHeader}>
        <Text style={styles.purchasedTicketsLabel}>{HomeMessages.PURCHASED_TICKETS}</Text>
        {countLabel !== null && <Text style={styles.ticketCount}>{countLabel}</Text>}
      </View>
      <TicketGameList tickets={tickets} draw={draw} status={status} onOpenTicket={onOpenTicket} />
      {moreGamesLabel !== null && (
        <Pressable onPress={onOpenAll} style={styles.moreGamesButton}>
          <Text style={styles.moreGamesLabel}>{moreGamesLabel}</Text>
          <Text style={styles.moreGamesChevron}>›</Text>
        </Pressable>
      )}
    </>
  );
}
