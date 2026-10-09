import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { devToolsStyles } from './DevTools.styles';
import { DevToolsMessages } from '../enums/messages';
import type { RankPreviewButton } from '../hooks/useDevTools';

interface DevToolsProps {
  rankButtons: RankPreviewButton[];
  onSendAlert: () => void;
  onOpenOnboarding: () => void;
}

export function DevTools({ rankButtons, onSendAlert, onOpenOnboarding }: DevToolsProps): React.ReactElement {
  const styles = useStyles(devToolsStyles);

  const rankPills: React.ReactElement[] = [];
  for (const button of rankButtons) {
    rankPills.push(
      <Pressable key={button.rank} onPress={button.onPress} accessibilityRole="button" style={styles.pill}>
        <AppText style={styles.pillLabel}>{button.label}</AppText>
      </Pressable>,
    );
  }

  return (
    <View style={styles.section}>
      <AppText style={styles.sectionTitle}>{DevToolsMessages.TITLE}</AppText>

      <AppText style={styles.rowTitle}>{DevToolsMessages.CELEBRATION}</AppText>
      <View style={styles.pillRow}>{rankPills}</View>

      <Pressable onPress={onSendAlert} accessibilityRole="button" style={styles.row}>
        <View style={styles.rowText}>
          <AppText style={styles.rowTitle}>{DevToolsMessages.ALERT}</AppText>
          <AppText style={styles.rowBody}>{DevToolsMessages.ALERT_BODY}</AppText>
        </View>
        <AppText style={styles.chevron}>›</AppText>
      </Pressable>

      <Pressable onPress={onOpenOnboarding} accessibilityRole="button" style={styles.row}>
        <AppText style={styles.rowTitle}>{DevToolsMessages.ONBOARDING}</AppText>
        <AppText style={styles.chevron}>›</AppText>
      </Pressable>
    </View>
  );
}
