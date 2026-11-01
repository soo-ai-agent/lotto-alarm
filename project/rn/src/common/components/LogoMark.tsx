import React, { useContext } from 'react';
import { Image, type ImageStyle } from 'expo-image';
import type { StyleProp } from 'react-native';
import { ViewSettingsContext } from '../design/viewSettingsContext';

const MARK_LIGHT = require('../../../assets/logo-mark.png');
const MARK_DARK = require('../../../assets/logo-mark-dark.png');

export function LogoMark({ style }: { style: StyleProp<ImageStyle> }): React.ReactElement {
  const { isDarkMode } = useContext(ViewSettingsContext);
  return <Image source={isDarkMode ? MARK_DARK : MARK_LIGHT} style={style} />;
}
