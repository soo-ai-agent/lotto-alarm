import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Ball } from '../../common/components/Ball';
import { Button } from '../../common/components/Button';
import { useStyles } from '../../common/design/useStyles';
import { useTextScale } from '../../common/design/useTextScale';
import { ButtonKind } from '../../common/enums/button';
import { BallLook, BallSize } from '../../common/enums/lotto';
import { ScanConfirmMessages } from '../enums/messages';
import { ScanSheet } from '../enums/scan';
import { scanConfirmStyles } from './ScanConfirm.styles';
import type { ScanSheetView } from '../hooks/useScan';

type ScanConfirmProps = Extract<ScanSheetView, { sheet: ScanSheet.CONFIRM_SAVE }>;

/** 인식한 용지를 저장하기 전에 번호를 보여 준다 — 게임 글자 · 번호 · 방식 */
export function ScanConfirm({ title, meta, games, onSave, onRescan }: ScanConfirmProps): React.ReactElement {
  const styles = useStyles(scanConfirmStyles);
  const scale: number = useTextScale();

  const rows: React.ReactElement[] = [];
  for (const game of games) {
    const balls: React.ReactElement[] = [];
    for (const number of game.numbers) {
      balls.push(<Ball key={number} value={number} size={BallSize.ROW} look={BallLook.PLAIN} />);
    }
    rows.push(
      <View key={game.label} style={styles.row}>
        <AppText style={styles.label}>{game.label}</AppText>
        <View style={styles.balls(scale)}>{balls}</View>
        <AppText style={styles.mode}>{game.mode}</AppText>
      </View>,
    );
  }

  return (
    <>
      <View style={styles.texts}>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.meta}>{meta}</AppText>
      </View>
      <View style={styles.games}>{rows}</View>
      <View style={styles.actions}>
        <Button label={ScanConfirmMessages.SAVE} kind={ButtonKind.PRIMARY} onPress={onSave} />
        <Button label={ScanConfirmMessages.RESCAN} kind={ButtonKind.LINK} onPress={onRescan} />
      </View>
    </>
  );
}
