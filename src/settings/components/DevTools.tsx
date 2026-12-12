import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { devToolsStyles } from './DevTools.styles';
import { DevToolsMessages } from '../enums/messages';
import type { RankPreviewButton } from '../hooks/useDevTools';

interface DevToolsProps {
  rankButtons: RankPreviewButton[];
  onSendAlert: () => void;
  onOpenOnboarding: () => void;
}

/** 개발 빌드의 설정 맨 아래에만 보인다 — 당첨 연출·알림·온보딩을 바로 띄워 본다 */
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
    <View>
      <AppText accessibilityRole="header" style={styles.sectionTitle}>{DevToolsMessages.TITLE}</AppText>

      <View style={styles.field}>
        <AppText style={styles.label}>{DevToolsMessages.CELEBRATION}</AppText>
        <View style={styles.pills}>{rankPills}</View>
      </View>

      <Pressable onPress={onSendAlert} accessibilityRole="button" style={styles.row}>
        <View style={styles.rowTexts}>
          <AppText style={styles.label}>{DevToolsMessages.ALERT}</AppText>
          <AppText style={styles.note}>{DevToolsMessages.ALERT_BODY}</AppText>
        </View>
        <Icon name={IconName.CHEVRON_RIGHT} size={styles.rowIconSize} color={styles.rowIconColor} />
      </Pressable>

      <Pressable onPress={onOpenOnboarding} accessibilityRole="button" style={styles.row}>
        <AppText style={styles.label}>{DevToolsMessages.ONBOARDING}</AppText>
        <Icon name={IconName.CHEVRON_RIGHT} size={styles.rowIconSize} color={styles.rowIconColor} />
      </Pressable>
    </View>
  );
}
