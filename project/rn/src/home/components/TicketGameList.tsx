import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { BallRow } from '../../common/components/Ball';
import { GameResult } from '../../draw/components/GameResult';
import { useTheme } from '../../common/design/useTheme';
import { judgeGame } from '../../common/lib/lottoRules';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { homeStyles } from '../screens/Home.styles';
import type { Draw, Ticket } from '../../common/types/lotto';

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
  const styles = homeStyles(useTheme());

  return (
    <>
      {tickets.map((ticket, ticketIndex) => (
        <View key={ticket.id} style={styles.ticketBlock}>
          {ticketIndex > 0 && <View style={styles.ticketDivider} />}
          <Pressable onPress={() => onOpenTicket(ticket.id)} style={styles.gameList}>
            {tickets.length > 1 && (
              <Text style={styles.ticketHeader}>{`용지 ${ticketIndex + 1}`}</Text>
            )}
            {ticket.games.map((game) => {
              const verdict = draw === null ? null : judgeGame(game.numbers, draw);
              return (
                <View key={game.label} style={styles.gameRow}>
                  <View style={styles.gameHeader}>
                    <View style={styles.gameLabelBox}>
                      <Text style={styles.gameLabel}>{game.label}</Text>
                      <Text style={styles.gameMode}>{game.mode}</Text>
                    </View>
                    <GameResult status={status} rank={verdict?.rank} prize={verdict?.fixedPrize} isSingleLine />
                  </View>
                  <BallRow numbers={game.numbers} />
                </View>
              );
            })}
          </Pressable>
        </View>
      ))}
    </>
  );
}
