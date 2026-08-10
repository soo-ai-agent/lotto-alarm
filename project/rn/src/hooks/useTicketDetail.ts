import { useCallback, useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { loadTickets, removeTicket } from '../services/ticketService';
import { loadDraws } from '../services/drawService';
import { formatDrawDate } from '../lib/round';
import { formatWon, judgeGame, judgeTicket } from '../lib/lottoRules';
import { Rank, RoundCheckStatus } from '../enums/lotto';
import { TicketResultMessages } from '../enums/messages';
import { notify } from '../lib/notify';
import type { Draw, Game, Ticket } from '../types/lotto';

const DELETE_TITLE = '이 티켓을 삭제할까요?';
const DELETE_CONFIRM = '삭제';
const NO_MATCH_HEADLINE = '이번엔 스치지 않았어요';
const WAITING_HEADLINE = '추첨을 기다리고 있어요';

export interface DetailGameRow {
  game: Game;
  status: RoundCheckStatus;
  /** 판정 전에는 없다 */
  rank?: Rank;
  prize?: number;
  matched?: number[];
}

export interface TicketDetailView {
  isReady: boolean;
  /** 삭제 직후처럼 티켓이 사라진 경우 없다 */
  ticket: Ticket | null;
  draw: Draw | null;
  roundLine: string;
  headline: string;
  registeredLine: string;
  rows: DetailGameRow[];
  onDelete: () => void;
  onBack: () => void;
}

export function useTicketDetail(): TicketDetailView {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [draw, setDraw] = useState<Draw | null>(null);
  const [isReady, setIsReady] = useState(false);

  const load = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
    const found = tickets.find((candidate) => candidate.id === params.id) ?? null;
    setTicket(found);
    setDraw(found === null ? null : draws[found.round] ?? null);
    setIsReady(true);
  }, [params.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = useCallback(async (): Promise<void> => {
    const tickets = await loadTickets();
    await removeTicket(params.id, tickets);
    notify.info(TicketResultMessages.DELETED);
    router.replace('/home');
  }, [params.id, router]);

  return {
    isReady,
    ticket,
    draw,
    roundLine: ticket === null ? '' : `${ticket.round}회 · ${formatDrawDate(ticket.round)} 추첨`,
    headline: toHeadline(ticket, draw),
    registeredLine: ticket === null ? '' : toRegisteredLine(ticket),
    rows: toRows(ticket, draw),
    onDelete: () => notify.confirm(DELETE_TITLE, DELETE_CONFIRM, () => void remove()),
    onBack: () => router.back(),
  };
}

function toHeadline(ticket: Ticket | null, draw: Draw | null): string {
  if (ticket === null || draw === null) return WAITING_HEADLINE;
  const verdict = judgeTicket(ticket, draw);
  if (verdict.bestRank === Rank.NONE) return NO_MATCH_HEADLINE;
  if (verdict.fixedTotal > 0) return `${formatWon(verdict.fixedTotal)} 당첨됐어요`;
  return `${verdict.bestRank}등 당첨됐어요`;
}

function toRegisteredLine(ticket: Ticket): string {
  const registered = new Date(ticket.registeredAt);
  return `${registered.getMonth() + 1}월 ${registered.getDate()}일 등록`;
}

function toRows(ticket: Ticket | null, draw: Draw | null): DetailGameRow[] {
  if (ticket === null) return [];
  return ticket.games.map((game) => {
    if (draw === null) return { game, status: RoundCheckStatus.WAITING_DRAW };
    const verdict = judgeGame(game.numbers, draw);
    return {
      game,
      status: RoundCheckStatus.DONE,
      rank: verdict.rank,
      prize: verdict.fixedPrize,
      matched: verdict.matched,
    };
  });
}
