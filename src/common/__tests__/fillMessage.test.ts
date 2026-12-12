import { fillMessage } from '../lib/fillMessage';

describe('fillMessage', () => {
  it('자리표시자를 값으로 바꾼다', () => {
    expect(fillMessage('{round}회 추첨까지\n{minutes}분 남았어요', { round: 1237, minutes: 5 })).toBe(
      '1237회 추첨까지\n5분 남았어요',
    );
  });

  it('값이 없는 자리표시자는 그대로 둔다', () => {
    expect(fillMessage('{round}회 {rank}등', { round: 1237 })).toBe('1237회 {rank}등');
  });
});
