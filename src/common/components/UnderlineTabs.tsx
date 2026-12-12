import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { underlineTabsStyles } from './UnderlineTabs.styles';
import type { SelectOption } from '../types/selectOption';

interface UnderlineTabsProps {
  tabs: SelectOption[];
  accessibilityLabel: string;
  /** 탭 줄 오른쪽 끝에 두는 조작 — 번호 직접 입력의 '게임 추가' 만 넘긴다 */
  children?: React.ReactNode;
}

/** 밑줄 탭 — 홈의 세부 메뉴, 회차 선택 시트의 거르기, 번호 직접 입력의 게임 탭이 같은 모양을 쓴다 */
export function UnderlineTabs({ tabs, accessibilityLabel, children }: UnderlineTabsProps): React.ReactElement {
  const styles = useStyles(underlineTabsStyles);

  const tabViews: React.ReactElement[] = [];
  for (const tab of tabs) {
    tabViews.push(
      <Pressable
        key={tab.key}
        onPress={tab.onSelect}
        accessibilityRole="tab"
        aria-selected={tab.isSelected}
        style={styles.tab(tab.isSelected)}
      >
        <AppText style={styles.label(tab.isSelected)}>{tab.label}</AppText>
      </Pressable>,
    );
  }

  return (
    <View accessibilityRole="tablist" accessibilityLabel={accessibilityLabel} style={styles.tabs}>
      {tabViews}
      {children}
    </View>
  );
}
