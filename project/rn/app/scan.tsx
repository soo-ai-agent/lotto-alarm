import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScanSheet, useScan } from '../src/hooks/useScan';
import { useTheme } from '../src/design/useTheme';
import { scanStyles } from '../src/components/scan/Scan.styles';
import { CameraResultMessages } from '../src/enums/messages';

const MANUAL_LABEL = '번호 직접 입력';
const PERMISSION_CTA = '허용하기';
const CLOSE_LABEL = '닫기';
const OPEN_EXISTING_LABEL = '기존 티켓 보기';

export default function ScanScreen(): React.ReactElement {
  const view = useScan();
  const styles = scanStyles(useTheme());
  const [permission, requestPermission] = useCameraPermissions();

  if (permission !== null && !permission.granted) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>{CameraResultMessages.PERMISSION_REQUIRED}</Text>
          <Pressable onPress={() => void requestPermission()} style={styles.permissionButton}>
            <Text style={styles.permissionButtonLabel}>{PERMISSION_CTA}</Text>
          </Pressable>
          <Pressable onPress={view.onClose}>
            <Text style={styles.guideSub}>{CLOSE_LABEL}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.screen}>
      <CameraView
        style={StyleSheet.absoluteFill}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={(event) => view.onScanned(event.data)}
      />
      <SafeAreaView style={styles.screen}>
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
          </View>
          <Text style={styles.guide}>{CameraResultMessages.GUIDE}</Text>
          <Text style={styles.guideSub}>{CameraResultMessages.GUIDE_SUB}</Text>
        </View>

        <View style={styles.manualWrap}>
          <Pressable onPress={view.onOpenManual}>
            <Text style={styles.manualLabel}>{MANUAL_LABEL}</Text>
          </Pressable>
        </View>
      </SafeAreaView>

      <Modal visible={view.sheet === ScanSheet.CONFIRM_DUPLICATED} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{view.duplicatedMessage}</Text>
            <Text style={styles.sheetBody}>등록된 기록이 있습니다</Text>
            <Pressable onPress={view.onOpenDuplicated} style={styles.sheetPrimary}>
              <Text style={styles.sheetPrimaryLabel}>{OPEN_EXISTING_LABEL}</Text>
            </Pressable>
            <Pressable onPress={view.onCloseSheet} style={styles.sheetSecondary}>
              <Text style={styles.sheetSecondaryLabel}>{CLOSE_LABEL}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
