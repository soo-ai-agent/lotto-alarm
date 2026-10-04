import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { scanStyles } from '../screens/Scan.styles';
import { scanConfirmSheetStyles } from './ScanConfirmSheet.styles';
import { BallRow } from '../../common/components/Ball';
import { ScanSheetMessages } from '../enums/messages';
import type { Game } from '../../common/types/lotto';

interface ScanConfirmSheetProps {
  isVisible: boolean;
  title: string;
  meta: string;
  games: Game[];
  onRescan: () => void;
  onSave: () => void;
}

export function ScanConfirmSheet({
  isVisible, title, meta, games, onRescan, onSave,
}: ScanConfirmSheetProps): React.ReactElement {
  const styles = useStyles(scanStyles);
  const sheetStyles = useStyles(scanConfirmSheetStyles);

  const gameRows: React.ReactElement[] = [];
  for (const game of games) {
    gameRows.push(
      <View key={game.label} style={sheetStyles.sheetGameRow}>
        <Text style={sheetStyles.sheetGameLabel}>
          {game.label}
          <Text style={sheetStyles.sheetGameMode}> {game.mode}</Text>
        </Text>
        <BallRow numbers={game.numbers} size={sheetStyles.sheetBallSize} gap={4} />
      </View>,
    );
  }

  return (
    <Modal visible={isVisible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <Text style={styles.sheetTitle}>{title}</Text>
          <Text style={styles.sheetBody}>{meta}</Text>

          <View style={sheetStyles.sheetGameList}>{gameRows}</View>

          <View style={sheetStyles.sheetActions}>
            <Pressable onPress={onRescan} style={sheetStyles.sheetRescan}>
              <Text style={sheetStyles.sheetRescanLabel}>{ScanSheetMessages.RESCAN}</Text>
            </Pressable>
            <Pressable onPress={onSave} style={sheetStyles.sheetSave}>
              <Text style={sheetStyles.sheetSaveLabel}>{ScanSheetMessages.SAVE}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
