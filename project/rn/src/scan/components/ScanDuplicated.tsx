import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Button } from '../../common/components/Button';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { ScanDuplicatedMessages } from '../enums/messages';
import { ScanSheet } from '../enums/scan';
import { scanDuplicatedStyles } from './ScanDuplicated.styles';
import type { ScanSheetView } from '../hooks/useScan';

type ScanDuplicatedProps = Extract<ScanSheetView, { sheet: ScanSheet.CONFIRM_DUPLICATED }>;

export function ScanDuplicated({ meta, onOpenHome, onScanAnother }: ScanDuplicatedProps): React.ReactElement {
  const styles = useStyles(scanDuplicatedStyles);

  return (
    <>
      <View style={styles.texts}>
        <AppText style={styles.title}>{ScanDuplicatedMessages.TITLE}</AppText>
        <AppText style={styles.meta}>{meta}</AppText>
      </View>
      <View style={styles.actions}>
        <Button label={ScanDuplicatedMessages.OPEN_HOME} kind={ButtonKind.PRIMARY} onPress={onOpenHome} />
        <Button label={ScanDuplicatedMessages.SCAN_ANOTHER} kind={ButtonKind.LINK} onPress={onScanAnother} />
      </View>
    </>
  );
}
