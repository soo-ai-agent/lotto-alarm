import React, { useEffect, useMemo } from 'react';
import { Animated, Easing, Pressable, Text } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { formatWon, isHighlightRank, toCelebrationLevel } from '../../common/lib/lottoRules';
import { CelebrationLevel } from '../../common/enums/lotto';
import { CelebrationMessages } from '../enums/messages';
import { celebrationStyles } from './Celebration.styles';
import { ConfettiRain, ExpandingRings, FloatingBalls, GlowPulse } from './CelebrationEffects';
import type { Celebration as CelebrationState } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

const FADE_IN_MS = 250;
const POP_IN_MS = 500;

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

function useEntrance(): { fade: Animated.Value; pop: Animated.Value } {
  const fade = useMemo(() => new Animated.Value(0), []);
  const pop = useMemo(() => new Animated.Value(0.72), []);

  useEffect(() => {
    const entrance = Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: FADE_IN_MS, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(pop, {
          toValue: 1.06,
          duration: POP_IN_MS * 0.55,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pop, {
          toValue: 1,
          duration: POP_IN_MS * 0.45,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]);
    entrance.start();
    return () => entrance.stop();
  }, [fade, pop]);

  return { fade, pop };
}
