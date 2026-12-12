import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { ScanMessages } from '../enums/messages';
import { scanTopBarStyles } from './ScanTopBar.styles';

interface ScanTopBarProps {
  /** 카메라 위에서는 테마와 상관없이 흰 글자로 그린다 */
  isOnCamera: boolean;
  onClose: () => void;
}

export function ScanTopBar({ isOnCamera, onClose }: ScanTopBarProps): React.ReactElement {
  const styles = useStyles(scanTopBarStyles);

  return (
    <View style={styles.bar}>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel={ScanMessages.CLOSE}
        style={styles.closeButton}
      >
        <Icon name={IconName.CLOSE} size={styles.closeIconSize} color={styles.ink(isOnCamera)} />
      </Pressable>
      <AppText style={styles.title(isOnCamera)}>{ScanMessages.TITLE}</AppText>
    </View>
  );
}
