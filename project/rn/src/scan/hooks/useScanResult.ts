import { useCallback, useRef, useState } from 'react';
import { inspectQr, loadTickets, type InspectOutcome } from '../../ticket/services/ticketService';
import { RegisterTicketResult } from '../../common/enums/results';
import { CameraResultMessages } from '../enums/messages';
import { ScanSheet } from '../enums/scan';
import type { ParsedTicket } from '../../ticket/lib/ticketQr';
import type { Ticket } from '../../common/types/lotto';

/** 확인 시트에 띄운 인식 결과는 저장 전까지 기기에 쓰지 않는다 */
export type ScanSheetState =
  | { sheet: ScanSheet.NONE }
  | { sheet: ScanSheet.CONFIRM_SAVE; scanned: ParsedTicket }
  | { sheet: ScanSheet.CONFIRM_DUPLICATED; duplicated: Ticket };

export interface ScanResult {
  sheetState: ScanSheetState;
  guideMessage: string;
  /** 파싱에 실패한 QR 원문. 개발 빌드에서만 채운다 — 실물 용지 형식을 확인하는 용도 */
  unparsedCode: string;
  onScanned: (raw: string) => void;
  onCloseSheet: () => void;
}

/** 비춘 QR 을 검사해 어느 시트를 띄울지 정한다. 시트가 떠 있는 동안에는 다음 인식을 받지 않는다 */
export function useScanResult(): ScanResult {
  const [sheetState, setSheetState] = useState<ScanSheetState>({ sheet: ScanSheet.NONE });
  const [guideMessage, setGuideMessage] = useState<string>(CameraResultMessages.GUIDE_SUB);
  const [unparsedCode, setUnparsedCode] = useState('');
  const isBusy = useRef(false);

  const inspect = useCallback(async (raw: string): Promise<void> => {
    const outcome: InspectOutcome = inspectQr(raw, await loadTickets());

    if (outcome.result === RegisterTicketResult.DUPLICATED) {
      setSheetState({ sheet: ScanSheet.CONFIRM_DUPLICATED, duplicated: outcome.duplicatedTicket });
      return;
    }
    if (outcome.result === RegisterTicketResult.FUTURE_ROUND) {
      setGuideMessage(CameraResultMessages.FUTURE_ROUND);
      isBusy.current = false;
      return;
    }
    if (outcome.result !== RegisterTicketResult.OK) {
      setGuideMessage(CameraResultMessages.NOT_A_TICKET);
      if (__DEV__) {
        setUnparsedCode(raw);
      }
      isBusy.current = false;
      return;
    }

    setGuideMessage(CameraResultMessages.GUIDE_SUB);
    setUnparsedCode('');
    setSheetState({ sheet: ScanSheet.CONFIRM_SAVE, scanned: outcome.parsed });
  }, []);

  return {
    sheetState,
    guideMessage,
    unparsedCode,
    onScanned: (raw: string) => {
      if (isBusy.current) {
        return;
      }
      isBusy.current = true;
      void inspect(raw);
    },
    onCloseSheet: () => {
      setSheetState({ sheet: ScanSheet.NONE });
      isBusy.current = false;
    },
  };
}
