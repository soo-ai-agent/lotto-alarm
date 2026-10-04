import React from 'react';
import { Animated } from 'react-native';
import { LogoMark } from '../../common/components/LogoMark';
import { useStyles } from '../../common/design/useStyles';
import { useRingingSwing } from '../hooks/useRingingSwing';
import { ringingLogoStyles } from './RingingLogo.styles';

export function RingingLogo(): React.ReactElement {
  const styles = useStyles(ringingLogoStyles);
  const rotate = useRingingSwing();

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      <LogoMark style={styles.mark} />
    </Animated.View>
  );
}
