import React from 'react';
import { Pressable, Text } from 'react-native';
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
      <Text style={styles.settingsIcon}>⚙︎</Text>
    </Pressable>
  );
}
