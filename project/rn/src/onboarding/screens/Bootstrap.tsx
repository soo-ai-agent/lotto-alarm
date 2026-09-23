import React from 'react';
import { Text, View } from 'react-native';
import { useBootstrap } from '../hooks/useBootstrap';
import { useTheme } from '../../common/design/useTheme';
import { JumpingBalls } from '../components/JumpingBalls';
import { bootstrapStyles } from './Bootstrap.styles';
import { AppMessages } from '../../common/enums/messages';
import { EmptyStateMessages } from '../../home/enums/messages';

export default function BootstrapScreen(): React.ReactElement {
  useBootstrap();
  const styles = bootstrapStyles(useTheme());

  return (
    <View style={styles.screen}>
      <JumpingBalls />
      <Text style={styles.appName}>{AppMessages.NAME}</Text>
      <Text style={styles.note}>{EmptyStateMessages.ON_DEVICE_ONLY}</Text>
    </View>
  );
}
