import React from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Ball, BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { DrawResultMessages } from '../enums/messages';
import { drawNumbersCardStyles } from './DrawNumbersCard.styles';
import type { Draw } from '../../common/types/lotto';

interface DrawNumbersCardProps {
  draw: Draw;
  /** 위아래 간격은 놓이는 화면이 정한다 */
  spacing: StyleProp<ViewStyle>;
}

export function DrawNumbersCard({ draw, spacing }: DrawNumbersCardProps): React.ReactElement {
  const styles = useStyles(drawNumbersCardStyles);

  return (
    <View style={[styles.card, spacing]}>
      <AppText style={styles.label}>{DrawResultMessages.DRAW_NUMBERS}</AppText>
      <View style={styles.ballRow}>
        <BallRow numbers={draw.numbers} mutedNumbers={[]} size={styles.ballSize} gap={styles.ballGap} />
        <View style={styles.bonusGroup}>
          <AppText style={styles.bonusMark}>+</AppText>
          <Ball value={draw.bonus} size={styles.ballSize} isMuted={false} />
        </View>
      </View>
    </View>
  );
}
