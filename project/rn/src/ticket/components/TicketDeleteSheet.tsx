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
    <BottomSheet onClose={onCancel}
      isVisible={isVisible} title={SelectedTicketMessages.DELETE_TITLE} body={SelectedTicketMessages.DELETE_BODY}
    >
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onCancel} style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}>
          <AppText style={styles.cancelLabel}>{SelectedTicketMessages.DELETE_CANCEL}</AppText>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onConfirm} style={({ pressed }) => [styles.confirmButton, pressed && styles.pressed]}>
          <AppText style={styles.confirmLabel}>{SelectedTicketMessages.DELETE_CONFIRM}</AppText>
        </Pressable>
      </View>
    </BottomSheet>
  );
}
