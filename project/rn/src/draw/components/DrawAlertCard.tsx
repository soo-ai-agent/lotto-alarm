import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { AlertPermission } from '../enums/alert';
import { DrawAlertMessages } from '../enums/messages';
import { drawAlertCardStyles } from './DrawAlertCard.styles';

interface DrawAlertCardProps {
  permission: AlertPermission;
  isVisible: boolean;
  onAllow: () => void;
  onDismiss: () => void;
  onOpenSettings: () => void;
}

export function DrawAlertCard({
  permission,
  isVisible,
  onAllow,
  onDismiss,
  onOpenSettings,
}: DrawAlertCardProps): React.ReactElement | null {
  const styles = useStyles(drawAlertCardStyles);

  if (permission === AlertPermission.DENIED) {
    return (
      <Pressable onPress={onOpenSettings} style={styles.deniedRow}>
        <Text style={styles.deniedText}>{DrawAlertMessages.DENIED_GUIDE}</Text>
        <Text style={styles.chevron}>›</Text>
      </Pressable>
    );
  }
  if (!isVisible) {
    return null;
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{DrawAlertMessages.TITLE}</Text>
      <Text style={styles.body}>{DrawAlertMessages.BODY}</Text>
      <View style={styles.actions}>
        <Pressable onPress={onDismiss} style={styles.laterButton}>
          <Text style={styles.laterLabel}>{DrawAlertMessages.LATER}</Text>
        </Pressable>
        <Pressable onPress={onAllow} style={styles.allowButton}>
          <Text style={styles.allowLabel}>{DrawAlertMessages.ALLOW}</Text>
        </Pressable>
      </View>
    </View>
  );
}
