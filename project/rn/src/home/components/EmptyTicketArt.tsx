import React from 'react';
import { Text, View } from 'react-native';
import { palette } from '../../common/design/tokens';
import { useStyles } from '../../common/design/useStyles';
import { EmptyStateMessages } from '../enums/messages';
import { emptyTicketArtStyles } from './EmptyTicketArt.styles';

const ART_BALL_COLORS = [
  palette.ball.first,
  palette.ball.second,
  palette.ball.third,
  palette.ball.fourth,
  palette.ball.fifth,
];

export function EmptyTicketArt(): React.ReactElement {
  const styles = useStyles(emptyTicketArtStyles);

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
