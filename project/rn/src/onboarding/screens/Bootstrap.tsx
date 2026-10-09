import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useBootstrap } from '../hooks/useBootstrap';
import { useStyles } from '../../common/design/useStyles';
import { RingingLogo } from '../components/RingingLogo';
import { bootstrapStyles } from './Bootstrap.styles';
import { AppMessages } from '../../common/enums/messages';

export default function BootstrapScreen(): React.ReactElement {
  const { versionLabel } = useBootstrap();
  const styles = useStyles(bootstrapStyles);

  return (
    <View style={styles.screen}>
      <RingingLogo />
      <AppText style={styles.appName}>{AppMessages.NAME}</AppText>
      <AppText style={styles.version}>{versionLabel}</AppText>
    </View>
  );
}
