import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { EmptyStateMessages } from '../enums/messages';
import { emptyTicketArtStyles } from './EmptyTicketArt.styles';

export function EmptyTicketArt(): React.ReactElement {
  const styles = useStyles(emptyTicketArtStyles);

  return (
    <View style={styles.emptyBody}>
      <View style={styles.emptyArt}>
        <View style={styles.emptyArtBallRow}>
          {styles.artBallColors.map((color) => (
            <View key={color} style={styles.emptyArtBall(color)} />
          ))}
        </View>
        <View style={styles.emptyArtBar} />
      </View>
      <AppText style={styles.localOnly}>{EmptyStateMessages.LOCAL_ONLY}</AppText>
    </View>
  );
}
