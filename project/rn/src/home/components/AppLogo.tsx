import React from 'react';
import { Animated, Pressable, Text } from 'react-native';
import { LogoMark } from '../../common/components/LogoMark';
import { useStyles } from '../../common/design/useStyles';
import { useRingingSwing } from '../../common/hooks/useRingingSwing';
import { AppMessages } from '../../common/enums/messages';
import { appLogoStyles } from './AppLogo.styles';

export function AppLogo(): React.ReactElement {
  const styles = useStyles(appLogoStyles);
  const { rotate, ring } = useRingingSwing(false);

  return (
    <Pressable onPress={ring} style={styles.logo} accessibilityLabel={AppMessages.NAME}>
      <Animated.View style={styles.swing(rotate)}>
        <LogoMark style={styles.logoMark} />
      </Animated.View>
      {/* 로고는 그림처럼 고정 크기다 — 앱·OS 의 글자 크기 배율을 받으면 고정된 마크와 비율·세로 보정이 어긋난다 */}
      <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75} style={styles.logoName} allowFontScaling={false}>{AppMessages.NAME}</Text>
    </Pressable>
  );
}
