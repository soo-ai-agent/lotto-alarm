import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { CameraView } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScan, type ScanView } from '../hooks/useScan';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from './Scan.styles';
import { ScanFrame } from '../components/ScanFrame';
import { CameraPermissionNotice } from '../components/CameraPermissionNotice';
import { ScanConfirmSheet } from '../components/ScanConfirmSheet';
import { ScanDuplicatedSheet } from '../components/ScanDuplicatedSheet';
import { CameraResultMessages } from '../enums/messages';

export default function ScanScreen(): React.ReactElement {
  const view: ScanView = useScan();
  const styles = useStyles(scanStyles);

  if (view.isPermissionDenied) {
    return <CameraPermissionNotice onAllow={view.onAllowCamera} onClose={view.onClose} />;
  }

  return (
    <View style={styles.screen}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={(event) => view.onScanned(event.data)}
      />
      <SafeAreaView style={styles.cameraOverlay}>
        <View style={styles.header}>
          <Pressable onPress={view.onClose} hitSlop={styles.closeHitSlop} style={styles.closeButton}>
            <AppText allowFontScaling={false} style={styles.closeLabel}>✕</AppText>
          </Pressable>
        </View>

        <ScanFrame {...view.frame} />

        <View style={styles.manualWrap}>
          <Pressable onPress={view.onOpenManual}>
            <AppText style={styles.manualLabel}>{CameraResultMessages.MANUAL_ENTRY}</AppText>
          </Pressable>
        </View>
      </SafeAreaView>

      <ScanConfirmSheet {...view.confirmSheet} />
      <ScanDuplicatedSheet {...view.duplicatedSheet} />
    </View>
  );
}
