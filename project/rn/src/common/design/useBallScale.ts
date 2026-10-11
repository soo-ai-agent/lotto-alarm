import { useContext } from 'react';
import { ballScale, ViewSettingsContext } from './viewSettingsContext';

/** 설정의 글자 크기 단계에 맞춘 용지 안 볼 배율 — 볼 안 숫자는 볼 크기를 따라 함께 커진다 */
export function useBallScale(): number {
  const { textSize } = useContext(ViewSettingsContext);
  return ballScale[textSize];
}
