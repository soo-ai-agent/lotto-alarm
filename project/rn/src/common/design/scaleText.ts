const SCALED_PROPERTIES = ['fontSize', 'lineHeight'];

/** 스타일 선언 하나 — `{ fontSize: 17, color: '#191F28' }` */
type StyleRule = Record<string, unknown>;
/** 상태를 받아 선언을 만드는 스타일 — `gameRow: (isJudged) => ({ … })` */
type StyleFactory = (...args: never[]) => StyleRule;
/** 크기만 든 칸도 있다 — `heroBallSize: 42` */
type Style = StyleRule | StyleFactory | number;

/** fontSize·lineHeight 에만 배율을 곱한다. 색·간격·볼 크기는 그대로 둔다. */
export function scaleText<T>(styles: T, scale: number): T {
  if (scale === 1) {
    return styles;
  }
  // 스타일 묶음은 파일마다 키가 달라 제네릭으로 받는다. 키도 값의 모양도 그대로 두므로 들어온 타입으로 되돌린다
  const scaled: Record<string, Style> = {};
  for (const [name, style] of Object.entries(styles as Record<string, Style>)) {
    scaled[name] = scaleStyle(style, scale);
  }
  return scaled as T;
}

function scaleStyle(style: Style, scale: number): Style {
  if (typeof style === 'function') {
    return (...args: never[]) => scaleRule(style(...args), scale);
  }
  if (typeof style === 'object') {
    return scaleRule(style, scale);
  }
  return style;
}

function scaleRule(rule: StyleRule, scale: number): StyleRule {
  const scaled: StyleRule = { ...rule };
  for (const property of SCALED_PROPERTIES) {
    const size = scaled[property];
    if (typeof size === 'number') {
      scaled[property] = size * scale;
    }
  }
  return scaled;
}
