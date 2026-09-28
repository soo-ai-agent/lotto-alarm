import { listHistoryRounds } from '../lib/roundList';

describe('listHistoryRounds', () => {
  it('최신 회차부터 거슬러 내려간다', () => {
    expect(listHistoryRounds(1236, [], 3)).toEqual([1236, 1235, 1234]);
  });

  it('1회차 아래로는 내려가지 않는다', () => {
    expect(listHistoryRounds(2, [], 5)).toEqual([2, 1]);
  });

  it('목록보다 오래된 회차라도 용지를 등록했으면 넣는다', () => {
    expect(listHistoryRounds(1236, [1100], 2)).toEqual([1236, 1235, 1100]);
  });

  it('목록 안의 회차를 등록했어도 한 번만 넣는다', () => {
    expect(listHistoryRounds(1236, [1235, 1235], 2)).toEqual([1236, 1235]);
  });

  it('최신 추첨 회차보다 뒤의 회차는 넣지 않는다', () => {
    expect(listHistoryRounds(1236, [1237], 2)).toEqual([1236, 1235]);
  });
});
