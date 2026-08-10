import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { inspectQr, loadTickets, registerScanned } from '../services/ticketService';
import { showInterstitialIfReady } from '../ads/interstitial';
import { formatWon, PRICE_PER_GAME } from '../lib/lottoRules';
import { formatDrawDate, formatRegisteredDate } from '../lib/round';
import { RegisterTicketResult } from '../enums/results';
import { TicketResultMessages } from '../enums/messages';
import { notify } from '../lib/notify';
import type { ParsedTicket } from '../lib/ticketQr';
import type { Game, Ticket } from '../types/lotto';

export enum ScanSheet {
  NONE = 'NONE',
  CONFIRM_SAVE = 'CONFIRM_SAVE',
  CONFIRM_DUPLICATED = 'CONFIRM_DUPLICATED',
}

export interface ScanView {
  sheet: ScanSheet;
  /** 저장 확인 시트 내용. 인식 전에는 없다 */
  confirmTitle: string;
  confirmMeta: string;
  confirmGames: Game[];
  /** 중복 시트에서 기존 티켓으로 이동할 때만 있다 */
  duplicatedTicketId: string | null;
  duplicatedTitle: string;
  duplicatedMeta: string;
  onScanned: (raw: string) => void;
  onSave: () => void;
  onRescan: () => void;
  onOpenDuplicated: () => void;
  onCloseSheet: () => void;
  onOpenManual: () => void;
  onClose: () => void;
}

export function useScan(): ScanView {
  const router = useRouter();
  const [sheet, setSheet] = useState<ScanSheet>(ScanSheet.NONE);
  /** 확인 시트에 띄운 인식 결과. 저장 전까지는 기기에 쓰지 않는다 */
  const [scanned, setScanned] = useState<ParsedTicket | null>(null);
  const [duplicated, setDuplicated] = useState<Ticket | null>(null);

  const inspect = useCallback(async (raw: string): Promise<void> => {
    const outcome = inspectQr(raw, await loadTickets());
    if (outcome.result === RegisterTicketResult.DUPLICATED) {
      setDuplicated(outcome.duplicatedTicket);
      setSheet(ScanSheet.CONFIRM_DUPLICATED);
      return;
    }
    // 인식 실패는 알리지 않는다 — 계속 비추면 된다
    if (outcome.result !== RegisterTicketResult.OK || outcome.parsed === null) return;
    setScanned(outcome.parsed);
    setSheet(ScanSheet.CONFIRM_SAVE);
  }, []);

  const save = useCallback(
    async (parsed: ParsedTicket): Promise<void> => {
      const outcome = await registerScanned(parsed, await loadTickets());
      if (outcome.result !== RegisterTicketResult.OK) {
        notify.info(TicketResultMessages.DUPLICATED);
        return;
      }
      notify.info(TicketResultMessages.SAVED);
      showInterstitialIfReady();
      router.replace('/home');
    },
    [router],
  );

  return {
    sheet,
    confirmTitle: scanned === null ? '' : `${scanned.round}회 티켓을 저장할까요?`,
    confirmMeta: scanned === null ? '' : toConfirmMeta(scanned),
    confirmGames: scanned?.games ?? [],
    duplicatedTicketId: duplicated?.id ?? null,
    duplicatedTitle: TicketResultMessages.DUPLICATED,
    duplicatedMeta: duplicated === null ? '' : toDuplicatedMeta(duplicated),
    onScanned: (raw: string) => {
      if (sheet === ScanSheet.NONE) void inspect(raw);
    },
    onSave: () => {
      if (scanned !== null) void save(scanned);
    },
    onRescan: () => {
      setSheet(ScanSheet.NONE);
      setScanned(null);
    },
    onOpenDuplicated: () => {
      if (duplicated !== null) router.replace(`/ticket/${duplicated.id}`);
    },
    onCloseSheet: () => {
      setSheet(ScanSheet.NONE);
      setDuplicated(null);
    },
    onOpenManual: () => router.push('/manual'),
    onClose: () => router.back(),
  };
}

function toConfirmMeta(parsed: ParsedTicket): string {
  const price = formatWon(parsed.games.length * PRICE_PER_GAME);
  return `${parsed.games.length}게임 · ${price} · 추첨일 ${formatDrawDate(parsed.round)} (토)`;
}

function toDuplicatedMeta(ticket: Ticket): string {
  return `${ticket.round}회 · ${formatRegisteredDate(ticket.registeredAt)}에 등록했습니다`;
}
