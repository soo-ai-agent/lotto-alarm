import React from 'react';
import { StyleSheet, Pressable, Text, View } from 'react-native';
import { CameraView } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScan } from '../hooks/useScan';
import { ScanSheet } from '../enums/scan';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from './Scan.styles';
import { ScanLine } from '../components/ScanLine';
import { CameraPermissionNotice } from '../components/CameraPermissionNotice';
import { ScanConfirmSheet } from '../components/ScanConfirmSheet';
import { ScanDuplicatedSheet } from '../components/ScanDuplicatedSheet';
import { CameraResultMessages } from '../enums/messages';

export default function ScanScreen(): React.ReactElement {
  const view = useScan();
  const styles = useStyles(scanStyles);

  if (view.isPermissionDenied) {
    return <CameraPermissionNotice onAllow={view.onAllowCamera} onClose={view.onClose} />;
  }

  return (
    <View style={styles.screen}>
      <CameraView
        style={StyleSheet.absoluteFill}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={(event) => view.onScanned(event.data)}
      />
      <SafeAreaView style={styles.cameraOverlay}>
        <View style={styles.header}>
          <Pressable onPress={view.onClose} style={styles.closeButton}>
            <Text style={styles.closeLabel}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.center}>
          <View style={styles.frame}>
            <View style={styles.corner('top', 'left')} />
            <View style={styles.corner('top', 'right')} />
            <View style={styles.corner('bottom', 'left')} />
            <View style={styles.corner('bottom', 'right')} />
            <ScanLine />
          </View>
          <Text style={styles.guide}>{CameraResultMessages.GUIDE}</Text>
          <Text style={styles.guideSub}>{view.guideMessage}</Text>
          {view.unparsedCode !== '' && (
            <View style={styles.rawCodeBox}>
              <Text style={styles.rawCodeTitle}>{CameraResultMessages.UNPARSED_CODE_TITLE}</Text>
              <Text style={styles.rawCode} selectable>
                {view.unparsedCode}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.manualWrap}>
          <Pressable onPress={view.onOpenManual}>
            <Text style={styles.manualLabel}>{CameraResultMessages.MANUAL_ENTRY}</Text>
          </Pressable>
        </View>
      </SafeAreaView>

      <ScanConfirmSheet
        isVisible={view.sheet === ScanSheet.CONFIRM_SAVE}
        title={view.confirmTitle}
        meta={view.confirmMeta}
        games={view.confirmGames}
        onRescan={view.onRescan}
        onSave={view.onSave}
      />

      <ScanDuplicatedSheet
        isVisible={view.sheet === ScanSheet.CONFIRM_DUPLICATED}
        title={view.duplicatedTitle}
        meta={view.duplicatedMeta}
        onOpenExisting={view.onOpenDuplicated}
        onClose={view.onCloseSheet}
      />
    </View>
  );
}
