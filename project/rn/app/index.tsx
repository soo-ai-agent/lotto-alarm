import React from 'react';
import { Text, View } from 'react-native';
import { useBootstrap } from '../src/hooks/useBootstrap';
import { useTheme } from '../src/design/useTheme';
import { JumpingBalls } from '../src/components/splash/JumpingBalls';
import { bootstrapStyles } from '../src/components/splash/Bootstrap.styles';
import { AppMessages, EmptyStateMessages } from '../src/enums/messages';

/** 네이티브 스플래시가 걷힌 뒤 진입 판정이 끝날 때까지 보이는 화면 */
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
