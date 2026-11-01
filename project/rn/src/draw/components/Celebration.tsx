import React from 'react';
import { Animated, Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { useReducedMotion } from '../../common/hooks/useReducedMotion';
import { formatWon, isHighlightRank, toCelebrationLevel } from '../../common/lib/lottoRules';
import { CelebrationLevel, Rank } from '../../common/enums/lotto';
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
  const rank: Rank = celebration.rank;
  const level: CelebrationLevel = toCelebrationLevel(rank);
  const styles = useStyles((theme) => celebrationStyles(theme, level));
  const isReduceMotionEnabled: boolean = useReducedMotion();
  const { fade, pop } = useEntrance(isReduceMotionEnabled);

  const hasKnownPrize: boolean = celebration.prizeTotal > 0;
  let rankLabel: string;
  let amount: string;
  if (hasKnownPrize) {
    rankLabel = fillMessage(LottoMessages.RANK_WON, { rank });
    amount = formatWon(celebration.prizeTotal);
  } else {
    rankLabel = CelebrationMessages.WON;
    amount = fillMessage(LottoMessages.RANK, { rank });
  }
  let guide: string;
  if (isHighlightRank(rank)) {
    guide = CelebrationMessages.CHECK_AT_STORE;
  } else {
    guide = CelebrationMessages.RECORDED;
  }

  const isMoving: boolean = !isReduceMotionEnabled;
  const hasGlow: boolean = isMoving && (level === CelebrationLevel.GRAND || level === CelebrationLevel.BIG);

  return (
    <Animated.View style={styles.fadingOverlay(fade)}>
      <Pressable
        style={styles.overlay}
        onPress={onDismiss}
        accessibilityRole="button"
        accessibilityHint={CelebrationMessages.DISMISS}
      >
        {hasGlow && <GlowPulse color={styles.glowColor} />}
        {isMoving && styles.confettiCount > 0 && <ConfettiRain count={styles.confettiCount} />}
        {isMoving && level === CelebrationLevel.GRAND && <ExpandingRings />}
        {isMoving && level === CelebrationLevel.QUIET && <FloatingBalls count={styles.floatingBallCount} />}

        <Animated.View style={styles.poppingContent(fade, pop)}>
          <AppText style={styles.rankLabel}>{rankLabel}</AppText>
          <AppText
            style={styles.amount}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={styles.amountMinimumFontScale}
          >
            {amount}
          </AppText>
          <AppText style={styles.sub}>
            {fillMessage(CelebrationMessages.ROUND_GUIDE, { round: celebration.round, guide })}
          </AppText>
        </Animated.View>

        <AppText style={styles.dismiss}>{CelebrationMessages.DISMISS}</AppText>
      </Pressable>
    </Animated.View>
  );
}
