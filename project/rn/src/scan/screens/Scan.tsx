import React from 'react';
import { Pressable, View } from 'react-native';
import { CameraView } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { useScan, type ScanView } from '../hooks/useScan';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from './Scan.styles';
import { ScanTopBar } from '../components/ScanTopBar';
import { ScanFrame } from '../components/ScanFrame';
import { ScanSheets } from '../components/ScanSheets';
import { CameraDenied } from '../components/CameraDenied';
import { ScanMessages } from '../enums/messages';

export default function ScanScreen(): React.ReactElement {
  const view: ScanView = useScan();
  const styles = useStyles(scanStyles);

  if (view.isPermissionDenied) {
    return (
      <CameraDenied
        onOpenDeviceSettings={view.onOpenDeviceSettings}
        onOpenManual={view.onOpenManual}
        onClose={view.onClose}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={(event) => view.onScanned(event.data)}
      />
      <SafeAreaView style={styles.overlay}>
        <ScanTopBar isOnCamera onClose={view.onClose} />
        <ScanFrame {...view.frame} />
        <View style={styles.manualWrap}>
          <Pressable onPress={view.onOpenManual} accessibilityRole="button" style={styles.manualButton}>
            <AppText style={styles.manualLabel}>{ScanMessages.MANUAL_ENTRY}</AppText>
          </Pressable>
        </View>
      </SafeAreaView>

      <ScanSheets sheet={view.sheet} onDismiss={view.onDismissSheet} />
    </View>
  );
}
