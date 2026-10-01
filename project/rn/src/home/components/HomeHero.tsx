import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { homeHeroStyles } from './HomeHero.styles';
import { CheckingSpinner } from './CheckingSpinner';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { HomeMessages } from '../enums/messages';

interface HomeHeroProps {
  isEmpty: boolean;
  statusLabel: string;
  headline: string;
  subline: string;
  currentStatus: RoundCheckStatus;
  onOpenHistory: () => void;
}

export function HomeHero({
  isEmpty, statusLabel, headline, subline, currentStatus, onOpenHistory,
}: HomeHeroProps): React.ReactElement {
  const styles = useStyles(homeHeroStyles);

  return (
    <View style={styles.hero}>
      <View style={styles.currentHeader}>
        <View style={styles.currentHeaderLeft}>
          <Text style={styles.currentLabel}>{HomeMessages.CURRENT_ROUND}</Text>
          {!isEmpty && <Text style={styles.statusChip}>{statusLabel}</Text>}
        </View>
        <Pressable onPress={onOpenHistory} style={styles.historyChip}>
          <Text style={styles.historyChipLabel}>{HomeMessages.OPEN_HISTORY}</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </View>
      <Text style={styles.headline}>{headline}</Text>
      <View style={styles.sublineRow}>
        <Text style={styles.subline}>{subline}</Text>
        {currentStatus === RoundCheckStatus.CHECKING && <CheckingSpinner />}
      </View>
    </View>
  );
}
