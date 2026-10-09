import React from 'react';
import { Animated, Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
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
      <AppText style={styles.logoName}>{AppMessages.NAME}</AppText>
    </Pressable>
  );
}
