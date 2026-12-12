import React from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BottomSheet } from '../../common/components/BottomSheet';
import { Icon } from '../../common/components/Icon';
import { UnderlineTabs } from '../../common/components/UnderlineTabs';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { RoundRow } from './RoundRow';
import { RoundSelectMessages } from '../enums/messages';
import { roundSelectSheetStyles } from './RoundSelectSheet.styles';
import type { RoundSelectSheetView } from '../hooks/useRoundSelect';

/** 회차 이동의 가운데를 누르면 올라오는 회차 목록 — 회차가 천 개가 넘어 시트 안에서 스크롤한다 */
export function RoundSelectSheet({
  isVisible, rows, filterTabs, onLoadMore, onClose,
}: RoundSelectSheetView): React.ReactElement {
  const styles = useStyles(roundSelectSheetStyles);

  return (
    <BottomSheet isVisible={isVisible} isTall onClose={onClose}>
      <View style={styles.header}>
        <AppText style={styles.title}>{RoundSelectMessages.TITLE}</AppText>
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={RoundSelectMessages.CLOSE}
          style={styles.closeButton}
        >
          <Icon name={IconName.CLOSE} size={styles.closeIconSize} color={styles.closeIconColor} />
        </Pressable>
      </View>
      <View style={styles.filter}>
        <UnderlineTabs tabs={filterTabs} accessibilityLabel={RoundSelectMessages.FILTER_LABEL} />
      </View>
      <FlatList
        style={styles.list}
        data={rows}
        keyExtractor={(row) => String(row.round)}
        onEndReached={onLoadMore}
        onEndReachedThreshold={0.5}
        renderItem={({ item: row }) => <RoundRow row={row} />}
      />
    </BottomSheet>
  );
}
