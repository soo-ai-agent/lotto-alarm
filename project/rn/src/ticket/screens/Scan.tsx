import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useScan } from '../hooks/useScan';
import { ScanSheet } from '../enums/scan';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from './Scan.styles';
import { ScanLine } from '../components/ScanLine';
import { BallRow } from '../../common/components/Ball';
import { CameraResultMessages, ScanSheetMessages } from '../enums/messages';

export default function ScanScreen(): React.ReactElement {
  const view = useScan();
  const styles = useStyles(scanStyles);
  const [permission, requestPermission] = useCameraPermissions();

  if (permission !== null && !permission.granted) {
    return (
      <SafeAreaView style={styles.screen}>
        <View style={styles.permissionBox}>
          <Text style={styles.permissionText}>{CameraResultMessages.PERMISSION_REQUIRED}</Text>
          <Pressable onPress={() => void requestPermission()} style={styles.permissionButton}>
            <Text style={styles.permissionButtonLabel}>{CameraResultMessages.ALLOW}</Text>
          </Pressable>
          <Pressable onPress={view.onClose}>
            <Text style={styles.guideSub}>{ScanSheetMessages.CLOSE}</Text>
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

      <Modal visible={view.sheet === ScanSheet.CONFIRM_SAVE} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{view.confirmTitle}</Text>
            <Text style={styles.sheetBody}>{view.confirmMeta}</Text>

            <View style={styles.sheetGameList}>
              {view.confirmGames.map((game) => (
                <View key={game.label} style={styles.sheetGameRow}>
                  <Text style={styles.sheetGameLabel}>
                    {game.label}
                    <Text style={styles.sheetGameMode}> {game.mode}</Text>
                  </Text>
                  <BallRow numbers={game.numbers} size={styles.sheetBallSize} gap={4} />
                </View>
              ))}
            </View>

            <View style={styles.sheetActions}>
              <Pressable onPress={view.onRescan} style={styles.sheetRescan}>
                <Text style={styles.sheetRescanLabel}>{ScanSheetMessages.RESCAN}</Text>
              </Pressable>
              <Pressable onPress={view.onSave} style={styles.sheetSave}>
                <Text style={styles.sheetSaveLabel}>{ScanSheetMessages.SAVE}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={view.sheet === ScanSheet.CONFIRM_DUPLICATED} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{view.duplicatedTitle}</Text>
            <Text style={styles.sheetBody}>{view.duplicatedMeta}</Text>
            <Pressable onPress={view.onOpenDuplicated} style={styles.sheetPrimary}>
              <Text style={styles.sheetPrimaryLabel}>{ScanSheetMessages.OPEN_EXISTING}</Text>
            </Pressable>
            <Pressable onPress={view.onCloseSheet} style={styles.sheetSecondary}>
              <Text style={styles.sheetSecondaryLabel}>{ScanSheetMessages.CLOSE}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
