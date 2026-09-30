import React from 'react';
import { Image, type ImageStyle, type StyleProp } from 'react-native';
import { useIsDarkMode } from '../design/useIsDarkMode';

/** 로고 원본(logo.png)에서 종 + 6번 공 부분만 잘라 낸 그림 */
const MARK_LIGHT = require('../../../assets/logo-mark.png');
/** 같은 그림의 다크 배경용 — 남색 종은 밝은 잉크, 공 둘레 흰 테는 다크 배경색 */
const MARK_DARK = require('../../../assets/logo-mark-dark.png');

export function LogoMark({ style }: { style: StyleProp<ImageStyle> }): React.ReactElement {
  return <Image source={useIsDarkMode() ? MARK_DARK : MARK_LIGHT} style={style} />;
}
