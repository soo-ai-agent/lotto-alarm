import React from 'react';
import { Pressable, ScrollView } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStyles } from '../../common/design/useStyles';
import { cameraPermissionNoticeStyles } from './CameraPermissionNotice.styles';
import { CameraResultMessages, ScanSheetMessages } from '../enums/messages';

interface CameraPermissionNoticeProps {
  onAllow: () => void;
  onClose: () => void;
}

export function CameraPermissionNotice({ onAllow, onClose }: CameraPermissionNoticeProps): React.ReactElement {
  const styles = useStyles(cameraPermissionNoticeStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.permissionBox}>
        <AppText style={styles.permissionText}>{CameraResultMessages.PERMISSION_REQUIRED}</AppText>
        <Pressable onPress={onAllow} style={styles.permissionButton}>
          <AppText style={styles.permissionButtonLabel}>{CameraResultMessages.ALLOW}</AppText>
        </Pressable>
        <Pressable onPress={onClose}>
          <AppText style={styles.closeLabel}>{ScanSheetMessages.CLOSE}</AppText>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
