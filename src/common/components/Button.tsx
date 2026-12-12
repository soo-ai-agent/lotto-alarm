import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { ButtonKind } from '../enums/button';
import { buttonStyles } from './Button.styles';

interface ButtonProps {
  label: string;
  kind: ButtonKind;
  onPress: () => void;
  /** 조건을 채워야 켜지는 버튼(직접 입력의 저장)만 넘긴다 — 나머지는 늘 켜져 있다 */
  disabled?: boolean;
}

/** 폭을 가득 채우는 버튼 — 화면·시트의 주요 행동과 그 아래 두 번째 선택지 */
export function Button({ label, kind, onPress, disabled = false }: ButtonProps): React.ReactElement {
  const styles = useStyles(buttonStyles);
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" style={styles.button(kind, disabled)}>
      <AppText style={styles.label(kind, disabled)}>{label}</AppText>
    </Pressable>
  );
}
