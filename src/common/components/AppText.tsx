import React from 'react';
import { Text, type TextProps, type TextStyle } from 'react-native';
import { useTextScale } from '../design/useTextScale';

interface AppTextProps extends TextProps {
  style: TextStyle & { fontSize: number; lineHeight: number };
}

export function AppText({ style, ...props }: AppTextProps): React.ReactElement {
  const scale: number = useTextScale();
  const scaledStyle: TextStyle = { ...style, fontSize: style.fontSize * scale, lineHeight: style.lineHeight * scale };
  return <Text {...props} style={scaledStyle} />;
}
