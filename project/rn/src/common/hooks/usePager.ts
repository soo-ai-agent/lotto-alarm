import { useEffect, useRef, type RefObject } from 'react';
import { useWindowDimensions, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollView } from 'react-native';

export interface PagerView {
  pageWidth: number;
  /** 처음 그릴 때 고른 칸에서 시작한다 */
  initialOffset: { x: number; y: number };
  onMomentumScrollEnd: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

/** 칸을 가로로 밀어 넘긴다(홈 용지·온보딩) — 멈춘 칸을 고른 칸으로 삼고, 밖에서 고르면 그 칸으로 밀어 준다 */
/** 넘기는 칸의 ScrollView 를 잡는 ref 는 따로 돌려준다 — 그리는 중 값과 섞이면 React 가 ref 를 읽는 것으로 본다 */
export function usePager(
  selectedIndex: number,
  onSwipeTo: (index: number) => void,
): { pagerRef: RefObject<ScrollView | null>; pager: PagerView } {
  const pagerRef = useRef<ScrollView | null>(null);
  const { width: pageWidth } = useWindowDimensions();

  useEffect(() => {
    pagerRef.current?.scrollTo({ x: selectedIndex * pageWidth, y: 0, animated: true });
  }, [selectedIndex, pageWidth]);

  const pager: PagerView = {
    pageWidth,
    initialOffset: { x: selectedIndex * pageWidth, y: 0 },
    onMomentumScrollEnd: (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      onSwipeTo(Math.round(event.nativeEvent.contentOffset.x / pageWidth));
    },
  };
  return { pagerRef, pager };
}
