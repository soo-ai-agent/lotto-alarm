import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { SelectedTicketMessages } from '../enums/messages';
import { ticketDeleteSheetStyles } from './TicketDeleteSheet.styles';
import { BottomSheet } from '../../common/components/BottomSheet';

interface TicketDeleteSheetProps {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function TicketDeleteSheet({ isVisible, onCancel, onConfirm }: TicketDeleteSheetProps): React.ReactElement {
  const styles = useStyles(ticketDeleteSheetStyles);

  return (
    <BottomSheet
      isVisible={isVisible} title={SelectedTicketMessages.DELETE_TITLE} body={SelectedTicketMessages.DELETE_BODY}
    >
      <View style={styles.actions}>
        <Pressable onPress={onCancel} style={styles.cancelButton}>
          <AppText style={styles.cancelLabel}>{SelectedTicketMessages.DELETE_CANCEL}</AppText>
        </Pressable>
        <Pressable onPress={onConfirm} style={styles.confirmButton}>
          <AppText style={styles.confirmLabel}>{SelectedTicketMessages.DELETE_CONFIRM}</AppText>
        </Pressable>
      </View>
    </BottomSheet>
  );
}
