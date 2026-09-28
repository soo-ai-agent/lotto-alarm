import { useCallback, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { loadAppearance, saveColorMode, saveTextSize } from '../services/settingsService';
import { ColorMode, TextSize } from '../../common/enums/appearance';
import { DEFAULT_TEXT_SIZE } from '../../common/design/tokens';
import type { Appearance } from '../../common/design/appearanceContext';

/** 앱 전체의 다크 모드·글자 크기. AppearanceProvider 가 한 번만 부른다 */
export function useAppearance(): Appearance {
  const systemScheme = useColorScheme();
  const [colorMode, setColorMode] = useState(ColorMode.SYSTEM);
  const [textSize, setTextSize] = useState(DEFAULT_TEXT_SIZE);

  useEffect(() => {
    let isActive = true;
    void loadAppearance().then((saved) => {
      if (isActive) {
        setColorMode(saved.colorMode);
        setTextSize(saved.textSize);
      }
    });
    return () => {
      isActive = false;
    };
  }, []);

  const changeDarkMode = useCallback((isOn: boolean): void => {
    const mode = isOn ? ColorMode.DARK : ColorMode.LIGHT;
    setColorMode(mode);
    void saveColorMode(mode);
  }, []);

  const changeTextSize = useCallback((size: TextSize): void => {
    setTextSize(size);
    void saveTextSize(size);
  }, []);

  return {
    isDarkMode: colorMode === ColorMode.SYSTEM ? systemScheme === 'dark' : colorMode === ColorMode.DARK,
    textSize,
    onChangeDarkMode: changeDarkMode,
    onChangeTextSize: changeTextSize,
  };
}
