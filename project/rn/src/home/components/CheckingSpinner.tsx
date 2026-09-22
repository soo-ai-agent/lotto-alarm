import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { useTheme } from '../../common/design/useTheme';
import { homeStyles } from '../screens/Home.styles';

const SPIN_MS = 900;

/** 판정 중인 회차 옆에만 도는 작은 링. 전체 화면 로딩은 쓰지 않는다 */
export function CheckingSpinner(): React.ReactElement {
  const styles = homeStyles(useTheme());
  const spin = useRef(new Animated.Value(0)).current;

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
