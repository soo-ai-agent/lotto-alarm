import React from 'react';
import { Text, View } from 'react-native';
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
      {/* 로고는 그림처럼 고정 크기다 — 앱·OS 의 글자 크기 배율을 받으면 고정된 마크와 비율이 어긋난다 */}
      <Text style={styles.appName} allowFontScaling={false}>{AppMessages.NAME}</Text>
      <AppText style={styles.version}>{versionLabel}</AppText>
    </View>
  );
}
