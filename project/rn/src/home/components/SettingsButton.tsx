import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { HomeMessages } from '../enums/messages';
import { settingsButtonStyles } from './SettingsButton.styles';

interface SettingsButtonProps {
  onPress: () => void;
}

export function SettingsButton({ onPress }: SettingsButtonProps): React.ReactElement {
  const styles = useStyles(settingsButtonStyles);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={HomeMessages.OPEN_SETTINGS}
      hitSlop={styles.settingsHitSlop}
      style={styles.settingsButton}
    >
      <AppText style={styles.settingsIcon}>⚙︎</AppText>
    </Pressable>
  );
}
