const SCALED_KEYS = ['fontSize', 'lineHeight'];

/**
 * 스타일 묶음의 fontSize·lineHeight 에만 배율을 곱한다. 색·간격·볼 크기는 그대로 둔다.
 * `gameRow: (isJudged) => ({ ... })` 처럼 함수로 된 스타일은 돌려주는 값에 곱한다.
 */
export function scaleText<T>(styles: T, scale: number): T {
  if (scale === 1) {
    return styles;
  }
  // 입력과 같은 모양을 그대로 돌려준다 — 바뀌는 것은 숫자 값뿐이다
  return scaleValue(styles, scale) as T;
}

// 스타일 묶음은 파일마다 모양이 달라 unknown 으로 받고 typeof 로 좁힌다
function scaleValue(value: unknown, scale: number): unknown {
  if (typeof value === 'function') {
    const style = value as (...args: unknown[]) => unknown;
    return (...args: unknown[]) => scaleValue(style(...args), scale);
  }
  if (Array.isArray(value)) {
    return value.map((item) => scaleValue(item, scale));
  }
  if (value === null || typeof value !== 'object') {
    return value;
  }
  const scaled: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (SCALED_KEYS.includes(key) && typeof entry === 'number') {
      scaled[key] = entry * scale;
    } else {
      scaled[key] = scaleValue(entry, scale);
    }
  }
  return scaled;
}
