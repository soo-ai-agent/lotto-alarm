import { TicketBlockMessages } from '../../ticket/enums/messages';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { BallRow } from '../../common/components/Ball';
import { GameResult } from '../../draw/components/GameResult';
import { useStyles } from '../../common/design/useStyles';
import { judgeGame } from '../../common/lib/lottoRules';
import { Rank, RoundCheckStatus } from '../../common/enums/lotto';
import { ticketGameListStyles } from './TicketGameList.styles';
import type { Draw, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';

interface TicketGameListProps {
  tickets: Ticket[];
  /** 판정 전에는 없다 */
  draw: Draw | null;
  status: RoundCheckStatus;
  onOpenTicket: (id: string) => void;
}

export function TicketGameList({
  tickets,
  draw,
  status,
  onOpenTicket,
}: TicketGameListProps): React.ReactElement {
  const styles = useStyles(ticketGameListStyles);

  return (
    <>
      {tickets.map((ticket, ticketIndex) => (
        <View key={ticket.id} style={styles.ticketBlock}>
          {ticketIndex > 0 && <View style={styles.ticketDivider} />}
          <Pressable onPress={() => onOpenTicket(ticket.id)} style={styles.gameList}>
            {tickets.length > 1 && (
              <Text style={styles.ticketHeader}>
                {fillMessage(TicketBlockMessages.TICKET_INDEX, { index: String(ticketIndex + 1) })}
              </Text>
            )}
            {ticket.games.map((game) => {
              const verdict = draw === null ? null : judgeGame(game.numbers, draw);
              const hasPrize = verdict !== null && verdict.rank !== Rank.NONE;
              return (
                <View key={game.label} style={styles.gameRow(verdict !== null, hasPrize)}>
                  <View style={styles.gameHeader}>
                    <View style={styles.gameLabelBox}>
                      <Text style={styles.gameLabel}>{game.label}</Text>
                      <Text style={styles.gameMode}>{game.mode}</Text>
                    </View>
                    <GameResult status={status} rank={verdict?.rank} prize={verdict?.fixedPrize} isSingleLine />
                  </View>
                  <BallRow numbers={game.numbers} matched={verdict?.matched} />
                </View>
              );
            })}
          </Pressable>
        </View>
      ))}
    </>
  );
}
