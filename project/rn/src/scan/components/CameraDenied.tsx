import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { Button } from '../../common/components/Button';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { IconName } from '../../common/enums/icon';
import { ScanTopBar } from './ScanTopBar';
import { CameraDeniedMessages } from '../enums/messages';
import { cameraDeniedStyles } from './CameraDenied.styles';

interface CameraDeniedProps {
  onOpenDeviceSettings: () => void;
  onOpenManual: () => void;
  onClose: () => void;
}

/** 카메라 권한을 거부한 뒤의 스캔 화면 — 설정을 열거나 번호를 직접 입력하는 두 길을 준다 */
export function CameraDenied({ onOpenDeviceSettings, onOpenManual, onClose }: CameraDeniedProps): React.ReactElement {
  const styles = useStyles(cameraDeniedStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <ScanTopBar isOnCamera={false} onClose={onClose} />
      <View style={styles.message}>
        <Icon name={IconName.CAMERA_OFF} size={styles.iconSize} color={styles.iconColor} />
        <AppText style={styles.title}>{CameraDeniedMessages.TITLE}</AppText>
        <AppText style={styles.body}>{CameraDeniedMessages.BODY}</AppText>
      </View>
      <View style={styles.actions}>
        <Button label={CameraDeniedMessages.OPEN_SETTINGS} kind={ButtonKind.PRIMARY} onPress={onOpenDeviceSettings} />
        <Button label={CameraDeniedMessages.MANUAL_ENTRY} kind={ButtonKind.LINK} onPress={onOpenManual} />
      </View>
    </SafeAreaView>
  );
}
