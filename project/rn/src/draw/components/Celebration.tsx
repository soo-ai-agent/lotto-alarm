import React from 'react';
import { Animated, Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { useReducedMotion } from '../../common/hooks/useReducedMotion';
import { formatWon, isHighlightRank } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { BallLook, BallSize } from '../../common/enums/lotto';
import { LottoMessages } from '../../common/enums/messages';
import { CelebrationMessages } from '../enums/messages';
import { useEntrance } from '../hooks/useEntrance';
import { celebrationStyles, SCATTERED_BALLS } from './Celebration.styles';
import type { Celebration as CelebrationContent } from '../../common/types/lotto';

interface CelebrationProps {
  celebration: CelebrationContent;
  onDismiss: () => void;
}

/** 당첨을 처음 확인한 순간 홈 위에 한 번 띄운다 — 1·2등은 화면 전체, 3~5등은 가운데 카드. 화면을 누르면 닫힌다 */
export function Celebration({ celebration, onDismiss }: CelebrationProps): React.ReactElement {
  const styles = useStyles(celebrationStyles);
  const isReduceMotionEnabled: boolean = useReducedMotion();
  const { fade, pop } = useEntrance(isReduceMotionEnabled);
  const { round, rank } = celebration;

  let amount: string = CelebrationMessages.PRIZE_PENDING;
  if (celebration.prizeTotal > 0) {
    amount = formatWon(celebration.prizeTotal);
  }

  if (!isHighlightRank(rank)) {
    return (
      <Animated.View style={styles.fading(fade)}>
        <Pressable
          onPress={onDismiss}
          accessibilityRole="button"
          accessibilityHint={CelebrationMessages.DISMISS}
          style={styles.scrim}
        >
          <Animated.View style={styles.card(pop)}>
            <AppText style={styles.cardRound}>{fillMessage(LottoMessages.ROUND, { round })}</AppText>
            <AppText style={styles.cardTitle}>{fillMessage(LottoMessages.RANK_WON, { rank })}</AppText>
            <AppText style={styles.cardAmount}>{amount}</AppText>
            <AppText style={styles.cardDismiss}>{CelebrationMessages.DISMISS}</AppText>
          </Animated.View>
        </Pressable>
      </Animated.View>
    );
  }

  const balls: React.ReactElement[] = [];
  for (const ball of SCATTERED_BALLS) {
    balls.push(
      <View key={ball.value} style={styles.scatteredBall(ball.left, ball.top)}>
        <Ball value={ball.value} size={BallSize.DRAW} look={BallLook.FILLED} />
      </View>,
    );
  }
  return (
    <Animated.View style={styles.fading(fade)}>
      <Pressable
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityHint={CelebrationMessages.DISMISS}
        style={styles.topScreen}
      >
        <View style={styles.scattered} accessible={false}>{balls}</View>
        <Animated.View style={styles.topContent(pop)}>
          <AppText style={styles.topTitle}>{fillMessage(CelebrationMessages.TOP_TITLE, { round, rank })}</AppText>
          <AppText style={styles.topAmount} numberOfLines={1} adjustsFontSizeToFit>{amount}</AppText>
        </Animated.View>
        <AppText style={styles.topDismiss}>{CelebrationMessages.DISMISS}</AppText>
      </Pressable>
    </Animated.View>
  );
}
