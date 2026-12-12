import { GAME_LABELS, isCompleteGame, toPickMode } from '../../common/lib/lottoRules';
import type { Game } from '../../common/types/lotto';

/**
 * 동행복권 용지 QR 은 URL 하나다 (형식 조사는 docs/TICKET_QR.md).
 *   http://m.dhlottery.co.kr/qr.do?method=winQr&v=1157m071822232944m131418223539…0000000645.net
 * v = 회차 4자리 + (구분문자 1 + 두 자리 번호 6개) × 게임 수 + 꼬리 숫자.
 * 꼬리는 용지 일련번호로 보이며 판정에 쓰이지 않아 버린다.
 */
const TICKET_PATTERN: RegExp = /[?&]v=(\d{4})((?:[a-z]\d{12})+)/i;
const GAME_PATTERN: RegExp = /([a-z])(\d{12})/gi;
const NUMBER_PATTERN: RegExp = /\d{2}/g;

export interface ParsedTicket {
  round: number;
  games: Game[];
}

/** 형식이 다르면 null */
export function parseTicketQr(raw: string): ParsedTicket | null {
  const ticketMatch: RegExpMatchArray | null = raw.match(TICKET_PATTERN);
  if (ticketMatch === null) {
    return null;
  }
  const [, roundDigits, gameDigits] = ticketMatch;
  const games: Game[] = [];
  for (const [, modeLetter, numberDigits] of gameDigits.matchAll(GAME_PATTERN)) {
    const numberMatches: RegExpMatchArray[] = [...numberDigits.matchAll(NUMBER_PATTERN)];
    const numbers: number[] = numberMatches.map((numberMatch) => Number(numberMatch[0]));
    if (isEmptySlot(numbers)) {
      continue;
    }
    const game: Game = {
      label: GAME_LABELS[games.length],
      mode: toPickMode(modeLetter.toLowerCase()),
      numbers,
    };
    if (!isCompleteGame(game)) {
      return null;
    }
    games.push(game);
  }

  if (games.length === 0) {
    return null;
  }
  return { round: Number(roundDigits), games };
}

/** 1게임만 사도 QR 에는 5슬롯이 다 들어오고, 사지 않은 슬롯은 번호가 전부 `00` 이다 (실물 용지로 확인) */
function isEmptySlot(numbers: number[]): boolean {
  return numbers.every((number) => number === 0);
}
