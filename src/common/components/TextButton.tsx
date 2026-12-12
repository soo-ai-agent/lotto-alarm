import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { textButtonStyles } from './TextButton.styles';

interface TextButtonProps {
  label: string;
  onPress: () => void;
}

/** 카드·패널 안의 작은 행동 — 글자만 있는 버튼 */
export function TextButton({ label, onPress }: TextButtonProps): React.ReactElement {
  const styles = useStyles(textButtonStyles);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={styles.button}>
      <AppText style={styles.label}>{label}</AppText>
    </Pressable>
  );
}
