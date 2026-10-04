import React from 'react';
import { Animated } from 'react-native';
import { useSpin } from '../hooks/useSpin';
import { useStyles } from '../../common/design/useStyles';
import { checkingSpinnerStyles } from './CheckingSpinner.styles';

export function CheckingSpinner(): React.ReactElement {
  const styles = useStyles(checkingSpinnerStyles);
  const rotate = useSpin();

  return <Animated.View style={[styles.spinner, { transform: [{ rotate }] }]} />;
}
