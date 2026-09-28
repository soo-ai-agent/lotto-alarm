import { scaleText } from '../design/scaleText';

const styles = {
  title: { fontSize: 20, lineHeight: 30, color: '#111111', marginTop: 8 },
  row: (isActive: boolean) => ({ fontSize: 10, padding: 4, color: isActive ? '#000000' : '#999999' }),
  ballSize: 40,
};

describe('scaleText', () => {
  it('fontSize·lineHeight 에만 배율을 곱한다', () => {
    const scaled = scaleText(styles, 1.5);
    expect(scaled.title).toEqual({ fontSize: 30, lineHeight: 45, color: '#111111', marginTop: 8 });
  });

  it('함수로 된 스타일은 돌려주는 값에 곱한다', () => {
    const scaled = scaleText(styles, 1.5);
    expect(scaled.row(true)).toEqual({ fontSize: 15, padding: 4, color: '#000000' });
  });

  it('글자가 아닌 크기 값은 그대로 둔다', () => {
    expect(scaleText(styles, 1.5).ballSize).toBe(40);
  });

  it('배율 1 이면 원본을 그대로 돌려준다', () => {
    expect(scaleText(styles, 1)).toBe(styles);
  });
});
