import React, { useContext } from 'react';
import { Platform, Text, type TextProps, type TextStyle } from 'react-native';
import { textScale, ViewSettingsContext } from '../design/viewSettingsContext';

interface AppTextProps extends TextProps {
  style: TextStyle & { fontSize: number; lineHeight: number };
}

export function AppText({ style, ...props }: AppTextProps): React.ReactElement {
  const { textSize } = useContext(ViewSettingsContext);
  const scale: number = textScale[textSize];
  const scaledStyle: TextStyle & { wordBreak?: 'keep-all' } = {
    // RN Web에서도 한글 단어 중간에 한 글자만 다음 줄로 떨어지지 않게 한다.
    ...(Platform.OS === 'web' ? { wordBreak: 'keep-all' as const } : {}), ...style, fontSize: style.fontSize * scale, lineHeight: style.lineHeight * scale };
  return <Text lineBreakStrategyIOS="hangul-word" textBreakStrategy="highQuality" {...props} style={scaledStyle} />;
}
