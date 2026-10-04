import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from '../screens/Scan.styles';
import { cameraPermissionNoticeStyles } from './CameraPermissionNotice.styles';
import { CameraResultMessages, ScanSheetMessages } from '../enums/messages';

interface CameraPermissionNoticeProps {
  onAllow: () => void;
  onClose: () => void;
}

export function CameraPermissionNotice({ onAllow, onClose }: CameraPermissionNoticeProps): React.ReactElement {
  const styles = useStyles(scanStyles);
  const noticeStyles = useStyles(cameraPermissionNoticeStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={noticeStyles.permissionBox}>
        <Text style={noticeStyles.permissionText}>{CameraResultMessages.PERMISSION_REQUIRED}</Text>
        <Pressable onPress={onAllow} style={noticeStyles.permissionButton}>
          <Text style={noticeStyles.permissionButtonLabel}>{CameraResultMessages.ALLOW}</Text>
        </Pressable>
        <Pressable onPress={onClose}>
          <Text style={styles.guideSub}>{ScanSheetMessages.CLOSE}</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
