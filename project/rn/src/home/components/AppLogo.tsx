import React from 'react';
import { Text, View } from 'react-native';
import { LogoMark } from '../../common/components/LogoMark';
import { useStyles } from '../../common/design/useStyles';
import { AppMessages } from '../../common/enums/messages';
import { homeStyles } from '../screens/Home.styles';

export function AppLogo(): React.ReactElement {
  const styles = useStyles(homeStyles);

  return (
    <View style={styles.logo} accessible accessibilityLabel={AppMessages.NAME}>
      <LogoMark style={styles.logoMark} />
      <Text style={styles.logoName}>{AppMessages.NAME}</Text>
    </View>
  );
}
