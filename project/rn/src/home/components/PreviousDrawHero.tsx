import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ball, BallRow } from '../../common/components/Ball';
import { useTheme } from '../../common/design/useTheme';
import { HomeMessages } from '../enums/messages';
import { homeStyles } from '../screens/Home.styles';
import type { Draw } from '../../common/types/lotto';

interface PreviousDrawHeroProps {
  round: number;
  drawDate: string;
  draw: Draw;
  onOpenRoundLookup: () => void;
}

export function PreviousDrawHero({
  round,
  drawDate,
  draw,
  onOpenRoundLookup,
}: PreviousDrawHeroProps): React.ReactElement {
  const styles = homeStyles(useTheme());

  return (
    <>
      <View style={styles.hero}>
        <View style={styles.sectionLabelRow}>
          <Text style={styles.sectionLabel}>{HomeMessages.PREVIOUS_RESULT}</Text>
          <Text style={styles.sectionLabelDate}>{`${drawDate} ${HomeMessages.DRAW_DAY_SUFFIX}`}</Text>
        </View>
        <Text style={styles.headline}>{`${round}회 당첨번호`}</Text>
        <View style={styles.heroBallRow}>
          <BallRow numbers={draw.numbers} size={styles.heroBallSize} gap={4} />
          <Text style={styles.bonusMark}>+</Text>
          <Ball value={draw.bonus} size={styles.heroBallSize} />
        </View>
        <Pressable onPress={onOpenRoundLookup} style={styles.roundLookupButton}>
          <Text style={styles.roundLookupLabel}>{HomeMessages.OPEN_ROUND_LOOKUP}</Text>
          <Text style={styles.roundLookupChevron}>›</Text>
        </Pressable>
      </View>
      <View style={styles.band} />
    </>
  );
}
