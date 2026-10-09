import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { homeHeroStyles } from './HomeHero.styles';
import { CheckingSpinner } from './CheckingSpinner';
import { HomeMessages } from '../enums/messages';
import type { HomeHeroView } from '../hooks/useHome';

export function HomeHero({
  isEmpty, statusLabel, headline, subline, isChecking, onOpenHistory,
}: HomeHeroView): React.ReactElement {
  const styles = useStyles(homeHeroStyles);

  return (
    <View style={styles.hero}>
      <View style={styles.currentHeader}>
        <View style={styles.currentHeaderLeft}>
          <AppText style={styles.currentLabel}>{HomeMessages.CURRENT_ROUND}</AppText>
          {!isEmpty && <AppText style={styles.statusChip}>{statusLabel}</AppText>}
        </View>
        <Pressable onPress={onOpenHistory} style={styles.historyChip}>
          <AppText style={styles.historyChipLabel}>{HomeMessages.OPEN_HISTORY}</AppText>
          <AppText style={styles.chevron}>›</AppText>
        </Pressable>
      </View>
      <AppText style={styles.headline}>{headline}</AppText>
      <View style={styles.sublineRow}>
        <AppText style={styles.subline}>{subline}</AppText>
        {isChecking && <CheckingSpinner />}
      </View>
    </View>
  );
}
