import { useContext } from 'react';
import { textScale, ViewSettingsContext } from './viewSettingsContext';

/** 설정의 글자 크기 단계에 맞춘 배율 — 글자와 번호 공이 같은 배율을 쓴다 */
export function useTextScale(): number {
  const { textSize } = useContext(ViewSettingsContext);
  return textScale[textSize];
}
