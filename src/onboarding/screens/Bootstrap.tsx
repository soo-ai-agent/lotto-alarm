import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { AppText } from '../../common/components/AppText';
import { useBootstrap } from '../hooks/useBootstrap';
import { useStyles } from '../../common/design/useStyles';
import { bootstrapStyles } from './Bootstrap.styles';
import { AppMessages } from '../../common/enums/messages';

const LOGO_FULL = require('../../../assets/logo-full.png');

/** 스플래시 — 로고 한 장과 버전. 앱 이름은 로고 그림 안에 있어 글자로 다시 쓰지 않는다 */
export default function BootstrapScreen(): React.ReactElement {
  const { versionLabel } = useBootstrap();
  const styles = useStyles(bootstrapStyles);

  return (
    <View style={styles.screen}>
      <View style={styles.center}>
        <View style={styles.logoTile}>
          <Image source={LOGO_FULL} style={styles.logo} accessibilityLabel={AppMessages.NAME} />
        </View>
      </View>
      <AppText style={styles.version}>{versionLabel}</AppText>
    </View>
  );
}
