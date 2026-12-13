import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTextScale } from '../design/useTextScale';

interface AppTextProps extends TextProps {
  style: TextStyle & { fontSize: number; lineHeight: number };
}

export function AppText({ style, ...props }: AppTextProps): React.ReactElement {
  const scale: number = useTextScale();
  const scaledStyle: TextStyle = { ...style, fontSize: style.fontSize * scale, lineHeight: style.lineHeight * scale };
  // 한글은 낱말 단위로 줄을 바꾼다 — 기본값은 '실/물' 처럼 낱말 가운데에서 끊는다 (iOS 만 지원)
  return <Text lineBreakStrategyIOS="hangul-word" {...props} style={scaledStyle} />;
}
