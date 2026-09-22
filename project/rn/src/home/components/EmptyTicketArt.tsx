import React from 'react';
import { Text, View } from 'react-native';
import { palette } from '../../common/design/tokens';
import { useTheme } from '../../common/design/useTheme';
import { EmptyStateMessages } from '../enums/messages';
import { homeStyles } from '../screens/Home.styles';

const ART_BALL_COLORS = [
  palette.ball.first,
  palette.ball.second,
  palette.ball.third,
  palette.ball.fourth,
  palette.ball.fifth,
];

/** 첫 실행 안내. 위로 문구 없이 용지 모양과 저장 정책만 담담하게 보여준다 */
export function EmptyTicketArt(): React.ReactElement {
  const styles = homeStyles(useTheme());

  return (
    <View style={styles.emptyBody}>
      <View style={styles.emptyArt}>
        <View style={styles.emptyArtBallRow}>
          {ART_BALL_COLORS.map((color) => (
            <View key={color} style={styles.emptyArtBall(color)} />
          ))}
        </View>
        <View style={styles.emptyArtBar} />
      </View>
      <Text style={styles.localOnly}>{EmptyStateMessages.LOCAL_ONLY}</Text>
    </View>
  );
}
