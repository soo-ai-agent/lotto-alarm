import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { TicketDetailMessages } from '../enums/messages';
import { ticketDeleteSheetStyles } from './TicketDeleteSheet.styles';
import { BottomSheet } from './BottomSheet';

interface TicketDeleteSheetProps {
  isVisible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function TicketDeleteSheet({ isVisible, onCancel, onConfirm }: TicketDeleteSheetProps): React.ReactElement {
  const styles = useStyles(ticketDeleteSheetStyles);

  return (
    <BottomSheet
      isVisible={isVisible} title={TicketDetailMessages.DELETE_TITLE} body={TicketDetailMessages.DELETE_BODY}
    >
      <View style={styles.actions}>
        <Pressable onPress={onCancel} style={styles.cancelButton}>
          <AppText style={styles.cancelLabel}>{TicketDetailMessages.DELETE_CANCEL}</AppText>
        </Pressable>
        <Pressable onPress={onConfirm} style={styles.confirmButton}>
          <AppText style={styles.confirmLabel}>{TicketDetailMessages.DELETE_CONFIRM}</AppText>
        </Pressable>
      </View>
    </BottomSheet>
  );
}
