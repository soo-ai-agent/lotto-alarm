import { GAME_LABELS, MAX_GAMES, isCompleteGame, toPickMode } from './lottoRules';
import type { Game } from '../types/lotto';

/**
 * 동행복권 용지 QR 파싱.
 * 예: http://m.dhlottery.co.kr/?v=1157q030811243340m071219263145
 * v = 회차 + (q|m|s + 두 자리 번호 6개) × 게임 수. q=자동 m=수동 s=반자동.
 * 실제 용지로 검증한 뒤 이 파일만 고치면 된다.
 */
const TICKET_PATTERN = /[?&]v=(\d{3,4})((?:[qms]\d{12})+)/i;
const GAME_PATTERN = /([qms])(\d{12})/gi;

export interface ParsedTicket {
  round: number;
  games: Game[];
}

/** 형식이 다르면 null — 호출부(services)가 결과 enum 으로 번역한다 */
export function parseTicketQr(raw: string): ParsedTicket | null {
  const ticketMatch = raw.match(TICKET_PATTERN);
  if (ticketMatch === null) return null;

  const games: Game[] = [];
  const pattern = new RegExp(GAME_PATTERN);
  let gameMatch: RegExpExecArray | null = pattern.exec(ticketMatch[2]);
  while (gameMatch !== null && games.length < MAX_GAMES) {
    const numbers = (gameMatch[2].match(/\d{2}/g) ?? []).map(Number);
    const game: Game = {
      label: GAME_LABELS[games.length],
      mode: toPickMode(gameMatch[1].toLowerCase()),
      numbers,
    };
    if (!isCompleteGame(game)) return null;
    games.push(game);
    gameMatch = pattern.exec(ticketMatch[2]);
  }

  if (games.length === 0) return null;
  return { round: Number(ticketMatch[1]), games };
}
