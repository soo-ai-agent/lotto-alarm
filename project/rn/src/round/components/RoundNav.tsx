import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { RoundNavMessages } from '../enums/messages';
import { roundNavStyles } from './RoundNav.styles';
import type { RoundNavView } from '../hooks/useRoundSelect';

/** 회차 이동 — 양옆 버튼은 한 회차씩 옮기고, 가운데를 누르면 회차 선택 시트가 올라온다 */
export function RoundNav({
  roundLabel, dateLabel, canGoPrevious, canGoNext, onPrevious, onNext, onOpenSheet,
}: RoundNavView): React.ReactElement {
  const styles = useStyles(roundNavStyles);

  return (
    <View style={styles.nav}>
      <Pressable
        onPress={onPrevious}
        disabled={!canGoPrevious}
        accessibilityRole="button"
        accessibilityLabel={RoundNavMessages.PREVIOUS}
        style={styles.stepButton}
      >
        <Icon name={IconName.CHEVRON_LEFT} size={styles.stepIconSize} color={styles.stepIconColor(canGoPrevious)} />
      </Pressable>
      <Pressable
        onPress={onOpenSheet}
        accessibilityRole="button"
        accessibilityLabel={RoundNavMessages.OPEN_SHEET}
        style={styles.center}
      >
        {/* 폭이 모자라면(글자 크게) 추첨일이 아랫줄로 내려간다 */}
        <View style={styles.labels}>
          <AppText style={styles.label}>{roundLabel}</AppText>
          <AppText style={styles.label}>{dateLabel}</AppText>
        </View>
        <Icon name={IconName.CHEVRON_DOWN} size={styles.openIconSize} color={styles.openIconColor} />
      </Pressable>
      <Pressable
        onPress={onNext}
        disabled={!canGoNext}
        accessibilityRole="button"
        accessibilityLabel={RoundNavMessages.NEXT}
        style={styles.stepButton}
      >
        <Icon name={IconName.CHEVRON_RIGHT} size={styles.stepIconSize} color={styles.stepIconColor(canGoNext)} />
      </Pressable>
    </View>
  );
}
