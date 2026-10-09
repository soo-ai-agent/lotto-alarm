import React, { useContext } from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { textScale, ViewSettingsContext } from '../design/viewSettingsContext';

interface AppTextProps extends TextProps {
  style: TextStyle & { fontSize: number; lineHeight: number };
}

export function AppText({ style, ...props }: AppTextProps): React.ReactElement {
  const { textSize } = useContext(ViewSettingsContext);
  const scale: number = textScale[textSize];
  const scaledStyle: TextStyle = { ...style, fontSize: style.fontSize * scale, lineHeight: style.lineHeight * scale };
  return <Text {...props} style={scaledStyle} />;
}
