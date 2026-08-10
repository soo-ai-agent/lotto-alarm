import React from 'react';
import { Text, View } from 'react-native';
import { useBootstrap } from '../src/hooks/useBootstrap';
import { useTheme } from '../src/design/useTheme';
import { JumpingBalls } from '../src/components/splash/JumpingBalls';
import { EmptyStateMessages } from '../src/enums/messages';

const APP_NAME = '행운의 로또';

/** 네이티브 스플래시가 걷힌 뒤 진입 판정이 끝날 때까지 보이는 화면 */
export default function BootstrapScreen(): React.ReactElement {
  useBootstrap();
  const theme = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, alignItems: 'center', justifyContent: 'center', gap: 22 }}>
      <JumpingBalls />
      <Text style={{ fontFamily: 'DoHyeon-Regular', fontSize: 26, letterSpacing: 0.3, color: theme.ink }}>
        {APP_NAME}
      </Text>
      <Text style={{ position: 'absolute', bottom: 56, fontSize: 11.5, color: theme.faint }}>
        {EmptyStateMessages.ON_DEVICE_ONLY}
      </Text>
    </View>
  );
}
