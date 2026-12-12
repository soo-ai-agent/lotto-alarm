import { toPayoutGuide } from '../lib/payoutGuide';
import { Rank } from '../../common/enums/lotto';

describe('toPayoutGuide', () => {
  it('1등은 농협은행 본점에서 실물 용지와 신분증으로 받는다', () => {
    expect(toPayoutGuide(Rank.FIRST, 1253)).toMatchObject({
      title: '1등 당첨금 받는 방법', place: 'NH농협은행 본점', bring: '실물 용지, 신분증',
    });
  });

  it('2·3등은 농협은행 지점에서 받는다', () => {
    expect(toPayoutGuide(Rank.SECOND, 1253).place).toBe('NH농협은행 지점');
    expect(toPayoutGuide(Rank.THIRD, 1253).place).toBe('NH농협은행 지점');
  });

  it('4·5등은 판매점에서 실물 용지만으로 받는다', () => {
    expect(toPayoutGuide(Rank.FIFTH, 1253)).toMatchObject({ place: '가까운 로또 판매점', bring: '실물 용지' });
  });

  it('기한은 추첨 다음 영업일부터 1년이다', () => {
    expect(toPayoutGuide(Rank.FIFTH, 1253).deadline).toBe('2027년 12월 7일(화)까지');
  });
});
