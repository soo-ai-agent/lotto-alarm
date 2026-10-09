import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { AlertPermission } from '../enums/alert';
import { DrawAlertMessages } from '../enums/messages';
import { drawAlertCardStyles } from './DrawAlertCard.styles';
import type { DrawAlertView } from '../hooks/useDrawAlert';

type DrawAlertCardProps = Pick<DrawAlertView, 'permission' | 'isRequestVisible' | 'onAllow' | 'onDismiss' | 'onOpenSettings'>;

export function DrawAlertCard({
  permission,
  isRequestVisible,
  onAllow,
  onDismiss,
  onOpenSettings,
}: DrawAlertCardProps): React.ReactElement | null {
  const styles = useStyles(drawAlertCardStyles);

  if (permission === AlertPermission.DENIED) {
    return (
      <Pressable onPress={onOpenSettings} style={styles.deniedRow}>
        <AppText style={styles.deniedText}>{DrawAlertMessages.DENIED_GUIDE}</AppText>
        <AppText style={styles.chevron}>›</AppText>
      </Pressable>
    );
  }
  if (!isRequestVisible) {
    return null;
  }

  return (
    <View style={styles.card}>
      <AppText style={styles.title}>{DrawAlertMessages.TITLE}</AppText>
      <AppText style={styles.body}>{DrawAlertMessages.BODY}</AppText>
      <View style={styles.actions}>
        <Pressable onPress={onDismiss} style={styles.laterButton}>
          <AppText style={styles.laterLabel}>{DrawAlertMessages.LATER}</AppText>
        </Pressable>
        <Pressable onPress={onAllow} style={styles.allowButton}>
          <AppText style={styles.allowLabel}>{DrawAlertMessages.ALLOW}</AppText>
        </Pressable>
      </View>
    </View>
  );
}
