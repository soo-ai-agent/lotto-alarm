import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { useBallScale } from '../../common/design/useBallScale';
import { GameBadge } from '../../ticket/components/GameBadge';
import { GameBadgeKind } from '../../ticket/enums/ticketCard';
import { SelectedTicketMessages } from '../../ticket/enums/messages';
import { homeTicketCardStyles } from './HomeTicketCard.styles';
import type { TicketCardView } from '../../ticket/lib/ticketCards';

interface HomeTicketCardProps {
  card: TicketCardView;
  isUnderTabs: boolean;
  onAskDelete: () => void;
}

/** 홈의 용지 — 게임마다 작은 공 한 줄과 오른쪽 결과 배지. 추첨 전에는 헤드라인이 이미 말하므로 배지를 두지 않는다 */
export function HomeTicketCard({ card, isUnderTabs, onAskDelete }: HomeTicketCardProps): React.ReactElement {
  const styles = useStyles(homeTicketCardStyles);
  const ballScale: number = useBallScale();
  const { width, fontScale } = useWindowDimensions();
  const isStacked = width < 360 || ballScale > 1 || fontScale > 1;

  const rows: React.ReactElement[] = [];
  for (const game of card.games) {
    rows.push(
      <View key={game.label} style={styles.row(isStacked)}>
        <View style={styles.label(isStacked)}>
          <AppText style={styles.gameLabel}>{game.label}</AppText>
          <AppText style={styles.gameMode}>{game.mode}</AppText>
        </View>
        {isStacked && game.badge.kind !== GameBadgeKind.WAITING && <View style={styles.stackedBadge}><GameBadge {...game.badge} /></View>}
        <View style={styles.numbers(isStacked)}>
          <BallRow
            numbers={game.numbers} mutedNumbers={game.mutedNumbers} size={styles.ballSize(ballScale)} gap={styles.ballGap}
          />
        </View>
        {!isStacked && game.badge.kind !== GameBadgeKind.WAITING && <View style={styles.badge}><GameBadge {...game.badge} /></View>}
      </View>,
    );
  }

  return (
    <View style={styles.card(isUnderTabs)}>
      <View style={styles.header(isStacked)}>
        <AppText style={styles.meta(isStacked)}>{card.meta}</AppText>
        <AppText style={styles.gameCount}>{card.gameCountLabel}</AppText>
        <Pressable
          onPress={onAskDelete}
          accessibilityRole="button"
          accessibilityLabel={SelectedTicketMessages.DELETE}
          hitSlop={styles.deleteHitSlop}
          style={styles.deleteButton}
        >
          <AppText style={styles.deleteLabel}>{SelectedTicketMessages.DELETE_SHORT}</AppText>
        </Pressable>
      </View>
      {rows}
    </View>
  );
}
