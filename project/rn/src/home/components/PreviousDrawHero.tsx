import React from 'react';
import { Text, View } from 'react-native';
import { Ball, BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { HomeMessages } from '../enums/messages';
import { homeStyles } from '../screens/Home.styles';
import { SettingsButton } from './SettingsButton';
import type { Draw } from '../../common/types/lotto';

interface PreviousDrawHeroProps {
  round: number;
  draw: Draw;
  onOpenSettings: () => void;
}

export function PreviousDrawHero({
  round,
  draw,
  onOpenSettings,
}: PreviousDrawHeroProps): React.ReactElement {
  const styles = useStyles(homeStyles);

  return (
    <>
      <View style={styles.hero}>
        <View style={styles.sectionLabelRow}>
          <Text style={styles.sectionLabel}>{HomeMessages.PREVIOUS_RESULT}</Text>
          <SettingsButton onPress={onOpenSettings} />
        </View>
        <Text style={styles.headline}>{`${round}회 당첨번호`}</Text>
        <View style={styles.heroBallRow}>
          <BallRow numbers={draw.numbers} size={styles.heroBallSize} gap={4} />
          <Text style={styles.bonusMark}>+</Text>
          <Ball value={draw.bonus} size={styles.heroBallSize} />
        </View>
      </View>
      <View style={styles.band} />
    </>
  );
}
