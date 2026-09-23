import { GAME_LABELS, MAX_GAMES, isCompleteGame, toPickMode } from '../../common/lib/lottoRules';
import type { Game } from '../../common/types/lotto';

/**
 * 동행복권 용지 QR 파싱.
 *
 * QR 안에는 URL 하나만 들어 있다. 당첨금·판매점·발행일 같은 정보는 없고,
 * 회차와 내가 고른 번호뿐이다 — 판정은 서버가 그 둘로 한다.
 *   http://m.dhlottery.co.kr/qr.do?method=winQr&v=1157m071822232944m131418223539…0000000645.net
 *
 * v = 회차 4자리 + (구분문자 1 + 두 자리 번호 6개) × 게임 수 + 꼬리 숫자
 * 꼬리는 용지 일련번호로 보이며 판정에 쓰이지 않아 버린다.
 * 구분문자는 q=자동 m=수동 s=반자동 으로 알려져 있으나 실물 용지로 확인이 필요하다
 * (docs/TICKET_QR.md). 그래서 모르는 문자는 버리지 않고 자동으로 본다.
 */
const TICKET_PATTERN = /[?&]v=(\d{4})((?:[a-z]\d{12})+)/i;
const GAME_PATTERN = /([a-z])(\d{12})/gi;
const NUMBER_PATTERN = /\d{2}/g;

export interface ParsedTicket {
  round: number;
  games: Game[];
}

/** 형식이 다르면 null — 호출부(services)가 결과 enum 으로 번역한다 */
export function parseTicketQr(raw: string): ParsedTicket | null {
  const ticketMatch = raw.match(TICKET_PATTERN);
  if (ticketMatch === null) {
    return null;
  }
  const games: Game[] = [];
  const pattern = new RegExp(GAME_PATTERN);
  let gameMatch: RegExpExecArray | null = pattern.exec(ticketMatch[2]);
  while (gameMatch !== null && games.length < MAX_GAMES) {
    const numbers = (gameMatch[2].match(NUMBER_PATTERN) ?? []).map(Number);
    if (isEmptySlot(numbers)) {
      gameMatch = pattern.exec(ticketMatch[2]);
      continue;
    }
    const game: Game = {
      label: GAME_LABELS[games.length],
      mode: toPickMode(gameMatch[1].toLowerCase()),
      numbers,
    };
    if (!isCompleteGame(game)) {
      return null;
    }
    games.push(game);
    gameMatch = pattern.exec(ticketMatch[2]);
  }

  if (games.length === 0) {
    return null;
  }
  return { round: Number(ticketMatch[1]), games };
}

/**
 * 사지 않은 게임 슬롯. 1게임만 사도 QR 에는 5슬롯이 다 들어오고,
 * 빈 자리는 번호가 전부 `00` 으로 채워진다 (실물 용지로 확인).
 */
function isEmptySlot(numbers: number[]): boolean {
  return numbers.every((number) => number === 0);
}
