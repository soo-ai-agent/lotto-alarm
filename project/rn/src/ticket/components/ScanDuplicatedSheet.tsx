import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from '../screens/Scan.styles';
import { scanDuplicatedSheetStyles } from './ScanDuplicatedSheet.styles';
import { ScanSheetMessages } from '../enums/messages';

interface ScanDuplicatedSheetProps {
  isVisible: boolean;
  title: string;
  meta: string;
  onOpenExisting: () => void;
  onClose: () => void;
}

export function ScanDuplicatedSheet({
  isVisible, title, meta, onOpenExisting, onClose,
}: ScanDuplicatedSheetProps): React.ReactElement {
  const styles = useStyles(scanStyles);
  const sheetStyles = useStyles(scanDuplicatedSheetStyles);

  return (
    <Modal visible={isVisible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.sheetTitle}>{title}</Text>
          <Text style={styles.sheetBody}>{meta}</Text>
          <Pressable onPress={onOpenExisting} style={sheetStyles.sheetPrimary}>
            <Text style={sheetStyles.sheetPrimaryLabel}>{ScanSheetMessages.OPEN_EXISTING}</Text>
          </Pressable>
          <Pressable onPress={onClose} style={sheetStyles.sheetSecondary}>
            <Text style={sheetStyles.sheetSecondaryLabel}>{ScanSheetMessages.CLOSE}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
