import React from 'react';
import { Animated, Pressable, Text } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { formatWon, isHighlightRank, toCelebrationLevel } from '../../common/lib/lottoRules';
import { CelebrationLevel } from '../../common/enums/lotto';
import { CelebrationMessages } from '../enums/messages';
import { useEntrance } from '../hooks/useEntrance';
import { celebrationStyles } from './Celebration.styles';
import { ConfettiRain, ExpandingRings, FloatingBalls, GlowPulse } from './CelebrationEffects';
import type { Celebration as CelebrationState } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

interface CelebrationProps {
  celebration: CelebrationState;
  onDismiss: () => void;
}

export function Celebration({ celebration, onDismiss }: CelebrationProps): React.ReactElement {
  const level = toCelebrationLevel(celebration.rank);
  const styles = useStyles((theme) => celebrationStyles(theme, level));
  const { fade, pop } = useEntrance();

  const hasKnownPrize = celebration.fixedTotal > 0;
  const rank = celebration.rank;
  const rankLabel = hasKnownPrize
    ? fillMessage(LottoMessages.RANK_WON, { rank })
    : CelebrationMessages.WON;
  const amount = hasKnownPrize
    ? formatWon(celebration.fixedTotal)
    : fillMessage(LottoMessages.RANK, { rank });
  const guide = isHighlightRank(rank)
    ? CelebrationMessages.CHECK_AT_STORE
    : CelebrationMessages.RECORDED;

  return (
    <Animated.View style={[styles.overlay, { opacity: fade }]}>
      <Pressable style={styles.overlay} onPress={onDismiss}>
        {level === CelebrationLevel.GRAND || level === CelebrationLevel.BIG ? (
          <>
            <GlowPulse color={styles.glowColor} />
            <ConfettiRain count={styles.confettiCount} />
          </>
        ) : null}
        {level === CelebrationLevel.GRAND && <ExpandingRings />}
        {level === CelebrationLevel.QUIET && <FloatingBalls count={styles.floatingBallCount} />}

        <Animated.View style={[styles.content, { transform: [{ scale: pop }], opacity: fade }]}>
          <Text style={styles.rankLabel}>{rankLabel}</Text>
          <Text style={styles.amount}>{amount}</Text>
          <Text style={styles.sub}>
            {fillMessage(CelebrationMessages.ROUND_GUIDE, { round: celebration.round, guide })}
          </Text>
        </Animated.View>

        <Text style={styles.dismiss}>{CelebrationMessages.DISMISS}</Text>
      </Pressable>
    </Animated.View>
  );
}
