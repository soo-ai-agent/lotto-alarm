import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, Text } from 'react-native';
import { useTheme } from '../../common/design/useTheme';
import { formatWon, isHighlightRank, toCelebrationLevel } from '../../common/lib/lottoRules';
import { CelebrationLevel } from '../../common/enums/lotto';
import { CelebrationMessages } from '../enums/messages';
import { celebrationStyles } from './Celebration.styles';
import { ConfettiRain, ExpandingRings, FloatingBalls, GlowPulse } from './CelebrationEffects';
import type { Celebration as CelebrationState } from '../../common/types/lotto';

const FADE_IN_MS = 250;
const POP_IN_MS = 500;

interface CelebrationProps {
  celebration: CelebrationState;
  onDismiss: () => void;
}

/**
 * 판정 직후 한 번 띄우는 축하 화면. 등수가 낮을수록 조용해지고 낙첨에는 아예 뜨지 않는다.
 * 1~3등 당첨금은 회차마다 달라 앱이 알 수 없으므로 금액 대신 등수를 크게 보여준다.
 */
export function Celebration({ celebration, onDismiss }: CelebrationProps): React.ReactElement {
  const level = toCelebrationLevel(celebration.rank);
  const styles = celebrationStyles(useTheme(), level);
  const { fade, pop } = useEntrance();

  const hasKnownPrize = celebration.fixedTotal > 0;
  const rankLabel = hasKnownPrize ? `${celebration.rank}등 당첨` : CelebrationMessages.WON;
  const amount = hasKnownPrize ? formatWon(celebration.fixedTotal) : `${celebration.rank}등`;
  const guide = isHighlightRank(celebration.rank)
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
          <Text style={styles.sub}>{`${celebration.round}회 · ${guide}`}</Text>
        </Animated.View>

        <Text style={styles.dismiss}>{CelebrationMessages.DISMISS}</Text>
      </Pressable>
    </Animated.View>
  );
}

/** 등장 연출(페이드 + 팝인)만 구동한다 */
function useEntrance(): { fade: Animated.Value; pop: Animated.Value } {
  const fade = useRef(new Animated.Value(0)).current;
  const pop = useRef(new Animated.Value(0.72)).current;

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
