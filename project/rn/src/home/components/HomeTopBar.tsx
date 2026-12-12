import React from 'react';
import { Pressable, View } from 'react-native';
import { Image } from 'expo-image';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { HomeMessages } from '../enums/messages';
import { homeTopBarStyles } from './HomeTopBar.styles';

const LOGO_SYMBOL = require('../../../assets/logo-symbol.png');

/** 홈 상단 바 — 왼쪽에 로고 심볼, 오른쪽에 설정. 앱 이름을 글자로 쓰지 않는다 */
export function HomeTopBar({ onOpenSettings }: { onOpenSettings: () => void }): React.ReactElement {
  const styles = useStyles(homeTopBarStyles);

  return (
    <View style={styles.bar}>
      <View style={styles.logoTile}>
        <Image source={LOGO_SYMBOL} style={styles.logo} accessibilityLabel={HomeMessages.LOGO} />
      </View>
      <Pressable
        onPress={onOpenSettings}
        accessibilityRole="button"
        accessibilityLabel={HomeMessages.OPEN_SETTINGS}
        style={styles.settingsButton}
      >
        <Icon name={IconName.SETTINGS} size={styles.settingsIconSize} color={styles.settingsIconColor} />
      </Pressable>
    </View>
  );
}
