const TEXT_SIZE_KEYS = ['fontSize', 'lineHeight'];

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
    if (TEXT_SIZE_KEYS.includes(key) && typeof entry === 'number') {
      scaled[key] = entry * scale;
    } else {
      scaled[key] = scaleValue(entry, scale);
    }
  }
  return scaled;
}
