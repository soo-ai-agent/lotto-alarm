import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BottomSheet } from '../../common/components/BottomSheet';
import { Button } from '../../common/components/Button';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { PayoutMessages } from '../enums/messages';
import { payoutSheetStyles } from './PayoutSheet.styles';
import type { PayoutGuideView } from '../hooks/usePayoutGuide';

/** 내 등수의 당첨금 받는 방법 — 받는 곳, 가져갈 것, 기한 */
export function PayoutSheet({ state, onClose }: PayoutGuideView): React.ReactElement {
  const styles = useStyles(payoutSheetStyles);

  const rows: React.ReactElement[] = [];
  if (state.isOpen) {
    const { guide } = state;
    const entries: [string, string][] = [
      [PayoutMessages.PLACE_LABEL, guide.place], [PayoutMessages.BRING_LABEL, guide.bring],
      [PayoutMessages.DEADLINE_LABEL, guide.deadline],
    ];
    for (const [label, value] of entries) {
      rows.push(
        <View key={label} style={styles.row}>
          <AppText style={styles.label}>{label}</AppText>
          <AppText style={styles.value}>{value}</AppText>
        </View>,
      );
    }
  }

  return (
    <BottomSheet isVisible={state.isOpen} isTall={false} onClose={onClose}>
      {state.isOpen && <AppText style={styles.title}>{state.guide.title}</AppText>}
      <View style={styles.table}>{rows}</View>
      <AppText style={styles.notice}>{PayoutMessages.NOTICE}</AppText>
      <Button label={PayoutMessages.CONFIRM} kind={ButtonKind.PRIMARY} onPress={onClose} />
    </BottomSheet>
  );
}
