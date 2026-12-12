import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BottomSheet } from '../../common/components/BottomSheet';
import { Button } from '../../common/components/Button';
import { useStyles } from '../../common/design/useStyles';
import { ButtonKind } from '../../common/enums/button';
import { TicketDeleteMessages } from '../enums/messages';
import { ticketDeleteSheetStyles } from './TicketDeleteSheet.styles';
import type { TicketDeleteView } from '../hooks/useTicketDelete';

/** 삭제는 되돌릴 수 없어 한 번 더 묻는다 — 위험색은 이 시트의 삭제 버튼에만 쓴다 */
export function TicketDeleteSheet({ state, onCancel, onConfirm }: TicketDeleteView): React.ReactElement {
  const styles = useStyles(ticketDeleteSheetStyles);

  return (
    <BottomSheet isVisible={state.isOpen} isTall={false} onClose={onCancel}>
      {state.isOpen && (
        <View style={styles.texts}>
          <AppText style={styles.title}>{state.title}</AppText>
          <AppText style={styles.meta}>{state.meta}</AppText>
          <AppText style={styles.body}>{TicketDeleteMessages.BODY}</AppText>
        </View>
      )}
      <View style={styles.actions}>
        <Button label={TicketDeleteMessages.CONFIRM} kind={ButtonKind.DANGER} onPress={onConfirm} />
        <Button label={TicketDeleteMessages.CANCEL} kind={ButtonKind.PLAIN} onPress={onCancel} />
      </View>
    </BottomSheet>
  );
}
