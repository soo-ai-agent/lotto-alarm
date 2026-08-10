import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { registerFromQr } from '../services/ticketService';
import { loadTickets } from '../services/ticketService';
import { showInterstitialIfReady } from '../ads/interstitial';
import { RegisterTicketResult } from '../enums/results';
import { TicketResultMessages } from '../enums/messages';
import { notify } from '../lib/notify';

export enum ScanSheet {
  NONE = 'NONE',
  CONFIRM_DUPLICATED = 'CONFIRM_DUPLICATED',
}

export interface ScanView {
  sheet: ScanSheet;
  /** 중복 시트에서 기존 티켓으로 이동할 때만 있다 */
  duplicatedTicketId: string | null;
  duplicatedMessage: string;
  onScanned: (raw: string) => void;
  onOpenDuplicated: () => void;
  onCloseSheet: () => void;
  onOpenManual: () => void;
  onClose: () => void;
}

export function useScan(): ScanView {
  const router = useRouter();
  const [sheet, setSheet] = useState<ScanSheet>(ScanSheet.NONE);
  const [duplicatedTicketId, setDuplicatedTicketId] = useState<string | null>(null);

  const register = useCallback(
    async (raw: string): Promise<void> => {
      const tickets = await loadTickets();
      const outcome = await registerFromQr(raw, tickets);

      if (outcome.result === RegisterTicketResult.DUPLICATED) {
        setDuplicatedTicketId(outcome.duplicatedTicketId);
        setSheet(ScanSheet.CONFIRM_DUPLICATED);
        return;
      }
      if (outcome.result !== RegisterTicketResult.OK) return;

      notify.info(TicketResultMessages.SAVED);
      showInterstitialIfReady();
      router.replace('/home');
    },
    [router],
  );

  return {
    sheet,
    duplicatedTicketId,
    duplicatedMessage: TicketResultMessages.DUPLICATED,
    onScanned: (raw: string) => {
      if (sheet === ScanSheet.NONE) void register(raw);
    },
    onOpenDuplicated: () => {
      if (duplicatedTicketId !== null) router.replace(`/ticket/${duplicatedTicketId}`);
    },
    onCloseSheet: () => {
      setSheet(ScanSheet.NONE);
      setDuplicatedTicketId(null);
    },
    onOpenManual: () => router.push('/manual'),
    onClose: () => router.back(),
  };
}
