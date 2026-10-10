import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { homeHeroStyles } from './HomeHero.styles';
import { CheckingSpinner } from './CheckingSpinner';
import { HomeMessages } from '../enums/messages';
import type { HomeHeroView } from '../hooks/useHome';

export function HomeHero({
  lead, headline, subline, isChecking, onOpenHistory,
}: HomeHeroView): React.ReactElement {
  const styles = useStyles(homeHeroStyles);

  return (
    <View style={styles.hero}>
      <View style={styles.currentHeader}>
        <AppText style={styles.currentLabel}>{HomeMessages.CURRENT_ROUND}</AppText>
        <Pressable onPress={onOpenHistory} style={styles.historyChip}>
          <AppText style={styles.historyChipLabel}>{HomeMessages.OPEN_HISTORY}</AppText>
          <AppText style={styles.chevron}>›</AppText>
        </Pressable>
      </View>
      {lead !== '' && <AppText style={styles.lead}>{lead}</AppText>}
      <AppText style={styles.headline(lead !== '')}>{headline}</AppText>
      <View style={styles.sublineRow}>
        <AppText style={styles.subline}>{subline}</AppText>
        {isChecking && <CheckingSpinner />}
      </View>
    </View>
  );
}
