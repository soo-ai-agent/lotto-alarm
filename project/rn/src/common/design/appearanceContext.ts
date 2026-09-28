import { createContext } from 'react';
import { TextSize } from '../enums/appearance';
import { DEFAULT_TEXT_SIZE } from './tokens';

/** 설정에서 고른 화면 모양. 값과 바꾸는 통로는 settings 의 AppearanceProvider 가 채운다 */
export interface Appearance {
  isDarkMode: boolean;
  textSize: TextSize;
  onChangeDarkMode: (isOn: boolean) => void;
  onChangeTextSize: (size: TextSize) => void;
}

/** Provider 밖(테스트 등)에서는 라이트·기본 글자 크기로 그리고, 바꾸기는 아무 일도 하지 않는다 */
export const AppearanceContext = createContext<Appearance>({
  isDarkMode: false,
  textSize: DEFAULT_TEXT_SIZE,
  onChangeDarkMode: () => undefined,
  onChangeTextSize: () => undefined,
});
