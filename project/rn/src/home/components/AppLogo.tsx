import React from 'react';
import { Text, View } from 'react-native';
import { LogoMark } from '../../common/components/LogoMark';
import { useStyles } from '../../common/design/useStyles';
import { AppMessages } from '../../common/enums/messages';
import { appLogoStyles } from './AppLogo.styles';

export function AppLogo(): React.ReactElement {
  const styles = useStyles(appLogoStyles);

  return (
    <View style={styles.logo} accessible accessibilityLabel={AppMessages.NAME}>
      <LogoMark style={styles.logoMark} />
      <Text style={styles.logoName}>{AppMessages.NAME}</Text>
    </View>
  );
}
