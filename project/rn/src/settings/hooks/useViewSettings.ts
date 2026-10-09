import { useCallback, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import type { ColorSchemeName } from 'react-native';
import { loadViewSettings, saveColorMode, saveTextSize } from '../services/settingsService';
import { ColorMode, DEFAULT_TEXT_SIZE, TextSize } from '../../common/enums/viewSettings';
import type { ViewSettings } from '../../common/design/viewSettingsContext';

/** ViewSettingsProvider 가 한 번만 부른다 */
export function useViewSettings(): ViewSettings {
  const systemScheme: ColorSchemeName = useColorScheme();
  const [colorMode, setColorMode] = useState(ColorMode.SYSTEM);
  const [textSize, setTextSize] = useState(DEFAULT_TEXT_SIZE);

  useEffect(() => {
    let isActive: boolean = true;
    void loadViewSettings().then((saved) => {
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
    let mode: ColorMode;
    if (isOn) {
      mode = ColorMode.DARK;
    } else {
      mode = ColorMode.LIGHT;
    }
    setColorMode(mode);
    void saveColorMode(mode);
  }, []);

  const changeTextSize = useCallback((size: TextSize): void => {
    setTextSize(size);
    void saveTextSize(size);
  }, []);

  let isDarkMode: boolean;
  if (colorMode === ColorMode.SYSTEM) {
    isDarkMode = systemScheme === 'dark';
  } else {
    isDarkMode = colorMode === ColorMode.DARK;
  }

  return {
    isDarkMode,
    textSize,
    onChangeDarkMode: changeDarkMode,
    onChangeTextSize: changeTextSize,
  };
}
