import React from 'react';
import { View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { AppLogo } from './AppLogo';
import { SettingsButton } from './SettingsButton';
import { homeHeaderStyles } from './HomeHeader.styles';

export function HomeHeader({ onOpenSettings }: { onOpenSettings: () => void }): React.ReactElement {
  const styles = useStyles(homeHeaderStyles);

  return (
    <View style={styles.header}>
      <AppLogo />
      <SettingsButton onPress={onOpenSettings} />
    </View>
  );
}
