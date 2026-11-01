import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { homeHeroStyles } from './HomeHero.styles';
import { CheckingSpinner } from './CheckingSpinner';
import { HomeMessages } from '../enums/messages';
import type { HomeHeroView } from '../hooks/useHome';

export function HomeHero({
  label, date, headline, subline, isUrgent, isChecking, roundSelectLabel, onOpenRoundSelect,
}: HomeHeroView): React.ReactElement {
  const styles = useStyles(homeHeroStyles);

  return (
    <View style={styles.hero}>
      <Pressable
        onPress={onOpenRoundSelect}
        accessibilityRole="button"
        accessibilityHint={HomeMessages.ROUND_SELECT_HINT}
        style={styles.roundSelect}
      >
        <AppText style={styles.roundSelectLabel}>{roundSelectLabel}</AppText>
        <AppText style={styles.roundSelectArrow}>▾</AppText>
      </Pressable>
      {label !== '' && <AppText style={styles.label}>{label}</AppText>}
      {date !== '' && <AppText style={styles.date}>{date}</AppText>}
      <AppText
        style={styles.headline(isUrgent)}
        numberOfLines={styles.headlineMaxLines}
        adjustsFontSizeToFit
        minimumFontScale={styles.headlineMinimumFontScale}
        lineBreakStrategyIOS="hangul-word"
      >
        {headline}
      </AppText>
      <View style={styles.sublineRow}>
        {subline !== '' && <AppText style={styles.subline}>{subline}</AppText>}
        {isChecking && <CheckingSpinner />}
      </View>
    </View>
  );
}
