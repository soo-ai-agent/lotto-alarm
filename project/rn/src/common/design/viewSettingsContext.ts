import { createContext } from 'react';
import { DEFAULT_TEXT_SIZE, TextSize } from '../enums/viewSettings';

/** 보통이 디자인 원본이고 한 단계마다 15% 씩 — 작게에서도 가장 작은 글자(14pt)가 iOS 최소 11pt 아래로 내려가지 않는다 */
export const textScale: Record<TextSize, number> = {
  [TextSize.SMALL]: 0.85,
  [TextSize.NORMAL]: 1,
  [TextSize.LARGE]: 1.15,
};

/** 용지 안 볼은 글자보다 한 단계 더 키운다 — 크게에서 1.15 배로는 번호가 작아 보였다(soo) */
export const ballScale: Record<TextSize, number> = {
  [TextSize.SMALL]: 0.85,
  [TextSize.NORMAL]: 1,
  [TextSize.LARGE]: 1.3,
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
