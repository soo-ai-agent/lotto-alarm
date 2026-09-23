import { listRounds } from '../lib/roundList';

describe('listRounds', () => {
  it('최신 회차부터 거슬러 내려간다', () => {
    expect(listRounds(1236, 3)).toEqual([1236, 1235, 1234]);
  });

  it('1회차 아래로는 내려가지 않는다', () => {
    expect(listRounds(2, 5)).toEqual([2, 1]);
  });
});
