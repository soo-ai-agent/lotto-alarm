import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { gameBadgeStyles } from './GameBadge.styles';
import type { GameBadge as GameBadgeView } from '../lib/ticketCards';

export function GameBadge({ kind, text }: GameBadgeView): React.ReactElement {
  const styles = useStyles(gameBadgeStyles);

  return (
    <View style={styles.badge(kind)}>
      <AppText style={styles.text(kind)}>{text}</AppText>
    </View>
  );
}
