import React from 'react';
import { Modal, Pressable, SectionList, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { RoundRow } from './RoundRow';
import { RoundFilterChips } from './RoundFilterChips';
import { RoundSelectMessages } from '../enums/messages';
import { roundSelectSheetStyles } from './RoundSelectSheet.styles';
import type { RoundSelectSheetView } from '../hooks/useRoundSelect';

/** 홈 위 회차 버튼을 누르면 올라오는 회차 목록 — 회차가 천 개가 넘어 화면 위 작은 드롭다운 대신 시트로 고른다 */
export function RoundSelectSheet({
  isVisible, sections, filter, withTicketCount, onChangeFilter, onLoadMore, onClose,
}: RoundSelectSheetView): React.ReactElement {
  const styles = useStyles(roundSelectSheetStyles);
  const bottomInset: number = useSafeAreaInsets().bottom;

  return (
    <Modal visible={isVisible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet(bottomInset)}>
          <AppText style={styles.title}>{RoundSelectMessages.TITLE}</AppText>
          {withTicketCount > 0 && (
            <RoundFilterChips filter={filter} withTicketCount={withTicketCount} onChange={onChangeFilter} />
          )}
          <SectionList
            sections={sections}
            keyExtractor={(row) => String(row.round)}
            stickySectionHeadersEnabled={false}
            onEndReached={onLoadMore}
            onEndReachedThreshold={0.5}
            renderSectionHeader={({ section }) => <AppText style={styles.sectionTitle}>{section.title}</AppText>}
            renderItem={({ item: row }) => <RoundRow row={row} />}
          />
        </View>
      </View>
    </Modal>
  );
}
