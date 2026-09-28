import React, { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { homeStyles } from '../screens/Home.styles';

const SPIN_MS = 900;

export function CheckingSpinner(): React.ReactElement {
  const styles = useStyles(homeStyles);
  const spin = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: SPIN_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [spin]);

  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  return <Animated.View style={[styles.spinner, { transform: [{ rotate }] }]} />;
}
