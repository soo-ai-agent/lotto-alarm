import { parseTicketQr, type ParsedTicket } from '../lib/ticketQr';
import { PickMode } from '../../common/enums/lotto';

describe('parseTicketQr', () => {
  // 실제 용지 QR 이 담고 있는 URL 형식 (docs/TICKET_QR.md)
  const REAL_TICKET =
    'http://m.dhlottery.co.kr/qr.do?method=winQr&v=1157m071822232944m131418223539m051617202641m012328303435m0507122025260000000645.net';

  it('실제 용지 형식에서 회차와 5게임을 읽는다', () => {
    const parsed: ParsedTicket | null = parseTicketQr(REAL_TICKET);
    expect(parsed?.round).toBe(1157);
    expect(parsed?.games).toHaveLength(5);
    expect(parsed?.games[0].numbers).toEqual([7, 18, 22, 23, 29, 44]);
    expect(parsed?.games[4].numbers).toEqual([5, 7, 12, 20, 25, 26]);
  });

  it('꼬리의 일련번호를 게임으로 오인하지 않는다', () => {
    // 마지막 게임 뒤 0000000645.net 은 번호가 아니다
    expect(parseTicketQr(REAL_TICKET)?.games.every((game) => game.numbers.length === 6)).toBe(true);
  });

  it('게임이 하나뿐인 용지도 읽는다', () => {
    const parsed: ParsedTicket | null = parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr&v=1107m061430314041');
    expect(parsed?.round).toBe(1107);
    expect(parsed?.games).toHaveLength(1);
  });

  // 실기기로 확인한 실물 용지 (2026-09, 1243회 1게임 구매)
  // 도메인이 qr.dhlottery.co.kr 이고, 사지 않은 슬롯이 n000000000000 으로 채워져 온다
  const REAL_ONE_GAME =
    'http://qr.dhlottery.co.kr/?v=1243q080912162345n000000000000n000000000000n000000000000n0000000000001216357458145401';

  it('사지 않은 슬롯(번호가 전부 0)은 건너뛴다', () => {
    const parsed: ParsedTicket | null = parseTicketQr(REAL_ONE_GAME);
    expect(parsed?.round).toBe(1243);
    expect(parsed?.games).toHaveLength(1);
    expect(parsed?.games[0].numbers).toEqual([8, 9, 12, 16, 23, 45]);
  });

  it('빈 슬롯만 있고 산 게임이 없으면 읽지 않는다', () => {
    expect(parseTicketQr('http://qr.dhlottery.co.kr/?v=1243n000000000000n000000000000')).toBeNull();
  });

  it('네 자리로 0 을 채운 회차를 읽는다', () => {
    const parsed: ParsedTicket | null = parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr&v=0843m192130333442');
    expect(parsed?.round).toBe(843);
  });

  it('구분문자로 선택방식을 읽는다', () => {
    const parsed: ParsedTicket | null = parseTicketQr('http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145s020304050607');
    expect(parsed?.games.map((game) => game.mode)).toEqual([PickMode.AUTO, PickMode.MANUAL, PickMode.SEMI_AUTO]);
  });

  it('로또 QR 이 아니면 null', () => {
    expect(parseTicketQr('https://example.com')).toBeNull();
    expect(parseTicketQr('http://m.dhlottery.co.kr/qr.do?method=winQr')).toBeNull();
    expect(parseTicketQr('http://m.dhlottery.co.kr/?v=1157m0718')).toBeNull();
  });
});
