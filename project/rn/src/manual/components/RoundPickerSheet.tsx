import React from 'react';
import { Modal, Pressable, SectionList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { roundPickerSheetStyles } from './RoundPickerSheet.styles';
import { ManualEntryMessages } from '../enums/messages';
import type { RoundPickerView } from '../hooks/useRoundPicker';

export function RoundPickerSheet({ isVisible, sections, onClose }: RoundPickerView): React.ReactElement {
  const styles = useStyles(roundPickerSheetStyles);
  const bottomInset: number = useSafeAreaInsets().bottom;

  return (
    <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet(bottomInset)}>
          <AppText style={styles.title}>{ManualEntryMessages.ROUND_PICKER_TITLE}</AppText>
          <SectionList
            sections={sections}
            keyExtractor={(option) => String(option.round)}
            renderSectionHeader={({ section }) => <AppText style={styles.sectionTitle}>{section.title}</AppText>}
            renderItem={({ item: option }) => (
              <Pressable
                onPress={option.onSelect}
                accessibilityRole="button"
                aria-selected={option.isSelected}
                style={styles.row(option.isSelected)}
              >
                <AppText style={styles.roundLabel(option.isSelected)}>{option.roundLabel}</AppText>
                <AppText style={styles.drawDate}>{option.drawDate}</AppText>
              </Pressable>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}
