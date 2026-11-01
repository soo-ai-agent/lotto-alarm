import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { BottomSheet } from '../../common/components/BottomSheet';
import type { ConfirmSheetView } from '../hooks/useScan';
import { scanConfirmSheetStyles } from './ScanConfirmSheet.styles';
import { BallRow } from '../../common/components/Ball';
import { ScanSheetMessages } from '../enums/messages';

export function ScanConfirmSheet({
  isVisible, title, meta, games, onRescan, onSave,
}: ConfirmSheetView): React.ReactElement {
  const styles = useStyles(scanConfirmSheetStyles);

  return (
    <BottomSheet onClose={onRescan} isVisible={isVisible} title={title} body={meta}>
      <View style={styles.gameList}>
        {games.map((game) => (
          <View key={game.label} style={styles.gameRow}>
            <AppText style={styles.gameLabel}>
              {game.label}
              <AppText style={styles.gameMode}> {game.mode}</AppText>
            </AppText>
            <BallRow
              numbers={game.numbers} mutedNumbers={[]} size={styles.ballSize} gap={styles.ballGap}
            />
          </View>
        ))}
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onRescan} style={({ pressed }) => [styles.rescanButton, pressed && styles.pressed]}>
          <AppText style={styles.rescanLabel}>{ScanSheetMessages.RESCAN}</AppText>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onSave} style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
          <AppText style={styles.saveLabel}>{ScanSheetMessages.SAVE}</AppText>
        </Pressable>
      </View>
    </BottomSheet>
  );
}
