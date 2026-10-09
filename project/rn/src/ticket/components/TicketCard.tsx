import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { GameBadge } from './GameBadge';
import { ticketCardStyles } from './TicketCard.styles';
import type { TicketCardView } from '../lib/ticketCards';

interface TicketCardProps {
  card: TicketCardView;
}

export function TicketCard({ card }: TicketCardProps): React.ReactElement {
  const styles = useStyles(ticketCardStyles);

  const gameRows: React.ReactElement[] = [];
  for (const [index, game] of card.games.entries()) {
    gameRows.push(
      <View key={game.label} style={styles.game(index === 0)}>
        <View style={styles.gameHeader}>
          <AppText style={styles.gameLabel}>{game.label}</AppText>
          <AppText style={styles.gameMode}>{game.mode}</AppText>
          {game.matchLabel !== '' && <AppText style={styles.matchLabel}>{game.matchLabel}</AppText>}
          <GameBadge {...game.badge} />
        </View>
        <BallRow
          numbers={game.numbers} mutedNumbers={game.mutedNumbers} size={styles.ballSize} gap={styles.ballGap}
        />
      </View>,
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {card.orderLabel !== '' && <AppText style={styles.order}>{card.orderLabel}</AppText>}
        <AppText style={styles.meta}>{card.meta}</AppText>
        <AppText style={styles.gameCount}>{card.gameCountLabel}</AppText>
      </View>
      {gameRows}
    </View>
  );
}
