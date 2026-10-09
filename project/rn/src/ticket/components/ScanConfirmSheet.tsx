import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { BottomSheet } from './BottomSheet';
import type { ConfirmSheetView } from '../hooks/useScan';
import { scanConfirmSheetStyles } from './ScanConfirmSheet.styles';
import { BallRow } from '../../common/components/Ball';
import { ScanSheetMessages } from '../enums/messages';

export function ScanConfirmSheet({
  isVisible, title, meta, games, onRescan, onSave,
}: ConfirmSheetView): React.ReactElement {
  const styles = useStyles(scanConfirmSheetStyles);

  const gameRows: React.ReactElement[] = [];
  for (const game of games) {
    gameRows.push(
      <View key={game.label} style={styles.gameRow}>
        <AppText style={styles.gameLabel}>
          {game.label}
          <AppText style={styles.gameMode}> {game.mode}</AppText>
        </AppText>
        <BallRow
          numbers={game.numbers} mutedNumbers={[]} size={styles.ballSize} gap={styles.ballGap}
        />
      </View>,
    );
  }

  return (
    <BottomSheet isVisible={isVisible} title={title} body={meta}>
      <View style={styles.gameList}>{gameRows}</View>
      <View style={styles.actions}>
        <Pressable onPress={onRescan} style={styles.rescanButton}>
          <AppText style={styles.rescanLabel}>{ScanSheetMessages.RESCAN}</AppText>
        </Pressable>
        <Pressable onPress={onSave} style={styles.saveButton}>
          <AppText style={styles.saveLabel}>{ScanSheetMessages.SAVE}</AppText>
        </Pressable>
      </View>
    </BottomSheet>
  );
}
