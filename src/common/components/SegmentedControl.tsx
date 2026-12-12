import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { segmentedControlStyles } from './SegmentedControl.styles';
import type { SelectOption } from '../types/selectOption';

interface SegmentedControlProps {
  options: SelectOption[];
  accessibilityLabel: string;
}

/** 선택 묶음 — 두세 개 중 하나를 고른다. 설정의 화면 모드·글자 크기, 번호 직접 입력의 방식 */
export function SegmentedControl({ options, accessibilityLabel }: SegmentedControlProps): React.ReactElement {
  const styles = useStyles(segmentedControlStyles);

  const optionViews: React.ReactElement[] = [];
  for (const option of options) {
    optionViews.push(
      <Pressable
        key={option.key}
        onPress={option.onSelect}
        accessibilityRole="radio"
        aria-checked={option.isSelected}
        style={styles.option(option.isSelected)}
      >
        <AppText style={styles.label(option.isSelected)}>{option.label}</AppText>
      </Pressable>,
    );
  }

  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={accessibilityLabel} style={styles.group}>
      {optionViews}
    </View>
  );
}
