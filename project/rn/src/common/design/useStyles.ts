import { useContext } from 'react';
import { AppearanceContext } from './appearanceContext';
import { scaleText } from './scaleText';
import { darkTheme, lightTheme, textScale, type Theme } from './tokens';

/** 지금 테마로 스타일을 만들고, 설정한 글자 크기를 입힌다 */
export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const { isDarkMode, textSize } = useContext(AppearanceContext);
  const theme = isDarkMode ? darkTheme : lightTheme;
  return scaleText(createStyles(theme), textScale[textSize]);
}
