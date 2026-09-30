import React from 'react';
import { Image, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { AppMessages } from '../../common/enums/messages';
import { homeStyles } from '../screens/Home.styles';

/** 로고 원본(logo.png)에서 종 + 6번 공 부분만 잘라 낸 그림 */
const MARK_IMAGE = require('../../../assets/logo-mark.png');

export function AppLogo(): React.ReactElement {
  const styles = useStyles(homeStyles);

  return (
    <View style={styles.logo} accessible accessibilityLabel={AppMessages.NAME}>
      <Image source={MARK_IMAGE} style={styles.logoMark} />
      <Text style={styles.logoName}>{AppMessages.NAME}</Text>
    </View>
  );
}
