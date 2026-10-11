import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { BottomSheet } from '../../common/components/BottomSheet';
import type { DuplicatedSheetView } from '../hooks/useScan';
import { scanDuplicatedSheetStyles } from './ScanDuplicatedSheet.styles';
import { ScanSheetMessages } from '../enums/messages';

export function ScanDuplicatedSheet({
  isVisible, title, meta, onOpenExisting, onClose,
}: DuplicatedSheetView): React.ReactElement {
  const styles = useStyles(scanDuplicatedSheetStyles);

  return (
    <BottomSheet isVisible={isVisible} title={title} body={meta}>
      <Pressable onPress={onOpenExisting} style={styles.openExistingButton}>
        <AppText style={styles.openExistingLabel}>{ScanSheetMessages.OPEN_EXISTING}</AppText>
      </Pressable>
      <Pressable onPress={onClose} style={styles.closeButton}>
        <AppText style={styles.closeLabel}>{ScanSheetMessages.CLOSE}</AppText>
      </Pressable>
    </BottomSheet>
  );
}
