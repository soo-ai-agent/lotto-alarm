import React from 'react';
import { Text, View } from 'react-native';
import { Ball, BallRow } from '../ball/Ball';
import { useTheme } from '../../design/useTheme';
import { HomeMessages } from '../../enums/messages';
import { homeStyles } from './Home.styles';
import type { Draw } from '../../types/lotto';

interface PreviousDrawHeroProps {
  round: number;
  drawDate: string;
  draw: Draw;
}

/** 홈 상단 "지난 회차 결과" 히어로. 빈 상태와 티켓이 있는 상태가 같은 골격을 쓴다 */
export function PreviousDrawHero({ round, drawDate, draw }: PreviousDrawHeroProps): React.ReactElement {
  const styles = homeStyles(useTheme());

  return (
    <>
      <View style={styles.hero}>
        <Text style={styles.sectionLabel}>{HomeMessages.PREVIOUS_RESULT}</Text>
        <Text style={styles.headline}>{`${round}회 당첨번호`}</Text>
        <Text style={styles.subline}>{`${drawDate} 토요일 추첨`}</Text>
        <View style={styles.heroBallRow}>
          <BallRow numbers={draw.numbers} size={styles.heroBallSize} />
          <Text style={styles.bonusMark}>+</Text>
          <Ball value={draw.bonus} size={styles.heroBallSize} />
        </View>
      </View>
      <View style={styles.band} />
    </>
  );
}
