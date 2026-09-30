import React, { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';
import { LogoMark } from '../../common/components/LogoMark';
import { useStyles } from '../../common/design/useStyles';
import { ringingLogoStyles } from './RingingLogo.styles';

/** 한쪽으로 기우는 각도 — 종이 울리는 만큼만, 넘어지지 않게 */
const SWING_DEGREES = 9;
/** 한쪽 끝까지 가는 데 걸리는 시간 */
const SWING_MS = 260;

export function RingingLogo(): React.ReactElement {
  const styles = useStyles(ringingLogoStyles);
  const swing = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const toEdge = (toValue: number) =>
      Animated.timing(swing, { toValue, duration: SWING_MS, easing: Easing.inOut(Easing.quad), useNativeDriver: true });
    const ringing = Animated.loop(Animated.sequence([toEdge(1), toEdge(-1), toEdge(0), Animated.delay(SWING_MS * 2)]));
    ringing.start();
    return () => ringing.stop();
  }, [swing]);

  const rotate = swing.interpolate({
    inputRange: [-1, 1],
    outputRange: [`-${SWING_DEGREES}deg`, `${SWING_DEGREES}deg`],
  });

  return (
    <Animated.View style={{ transform: [{ rotate }] }}>
      <LogoMark style={styles.mark} />
    </Animated.View>
  );
}
