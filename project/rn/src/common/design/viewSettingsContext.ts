import { createContext } from 'react';
import { DEFAULT_TEXT_SIZE, TextSize } from '../enums/viewSettings';

/** 한 단계마다 디자인 원본의 15% 씩 줄여, 버튼을 바꾸면 차이가 눈에 띄게 한다 */
export const textScale: Record<TextSize, number> = {
  [TextSize.SMALL]: 0.7,
  [TextSize.NORMAL]: 0.85,
  [TextSize.LARGE]: 1,
};

export interface ViewSettings {
  isDarkMode: boolean;
  textSize: TextSize;
  onChangeDarkMode: (isOn: boolean) => void;
  onChangeTextSize: (size: TextSize) => void;
}

export const ViewSettingsContext = createContext<ViewSettings>({
  isDarkMode: false,
  textSize: DEFAULT_TEXT_SIZE,
  onChangeDarkMode: () => undefined,
  onChangeTextSize: () => undefined,
});
