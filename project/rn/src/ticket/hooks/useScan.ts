import { useCallback, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { inspectQr, loadTickets, registerScanned } from '../services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import { formatWon, PRICE_PER_GAME } from '../../common/lib/lottoRules';
import { formatDrawDate, formatRegisteredDate } from '../../common/lib/round';
import { RegisterTicketResult } from '../../common/enums/results';
import { CameraResultMessages, TicketResultMessages } from '../enums/messages';
import { notify } from '../../common/lib/notify';
import { ScanSheet } from '../enums/scan';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { ParsedTicket } from '../lib/ticketQr';
import type { Game, Ticket } from '../../common/types/lotto';

export interface ScanView {
  sheet: ScanSheet;
  /** 조준 영역 아래 안내. 로또 용지가 아닌 QR 을 비추면 바뀐다 */
  guideMessage: string;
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
  const navigation = useNavigation<StackNavigation>();
  const [sheet, setSheet] = useState<ScanSheet>(ScanSheet.NONE);
  /** 확인 시트에 띄운 인식 결과. 저장 전까지는 기기에 쓰지 않는다 */
  const [scanned, setScanned] = useState<ParsedTicket | null>(null);
  const [duplicated, setDuplicated] = useState<Ticket | null>(null);
  const [isUnknownCode, setIsUnknownCode] = useState(false);
  /**
   * 카메라는 같은 코드를 초당 여러 번 올린다. 상태 반영을 기다리면 그 사이에
   * 같은 용지가 여러 번 처리되므로 ref 로 즉시 잠근다.
   */
  const isBusy = useRef(false);

  const inspect = useCallback(async (raw: string): Promise<void> => {
    const outcome = inspectQr(raw, await loadTickets());

    if (outcome.result === RegisterTicketResult.DUPLICATED) {
      setDuplicated(outcome.duplicatedTicket);
      setSheet(ScanSheet.CONFIRM_DUPLICATED);
      return;
    }
    // 로또 용지가 아닌 QR 은 안내 문구만 바꾼다 — 팝업 없이 계속 비추면 된다
    if (outcome.result !== RegisterTicketResult.OK || outcome.parsed === null) {
      setIsUnknownCode(true);
      isBusy.current = false;
      return;
    }

    setIsUnknownCode(false);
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
      navigation.replace(Route.HOME);
    },
    [navigation],
  );

  return {
    sheet,
    confirmTitle: scanned === null ? '' : `${scanned.round}회 티켓을 저장할까요?`,
    confirmMeta: scanned === null ? '' : toConfirmMeta(scanned),
    confirmGames: scanned?.games ?? [],
    duplicatedTicketId: duplicated?.id ?? null,
    duplicatedTitle: TicketResultMessages.DUPLICATED,
    duplicatedMeta: duplicated === null ? '' : toDuplicatedMeta(duplicated),
    guideMessage: isUnknownCode ? CameraResultMessages.NOT_A_TICKET : CameraResultMessages.GUIDE_SUB,
    onScanned: (raw: string) => {
      if (isBusy.current) {
        return;
      }
      isBusy.current = true;
      void inspect(raw);
    },
    onSave: () => {
      if (scanned !== null) void save(scanned);
    },
    onRescan: () => {
      setSheet(ScanSheet.NONE);
      setScanned(null);
      isBusy.current = false;
    },
    onOpenDuplicated: () => {
      if (duplicated !== null) navigation.replace(Route.TICKET, { id: duplicated.id });
    },
    onCloseSheet: () => {
      setSheet(ScanSheet.NONE);
      setDuplicated(null);
      isBusy.current = false;
    },
    onOpenManual: () => navigation.navigate(Route.MANUAL),
    onClose: () => navigation.goBack(),
  };
}

function toConfirmMeta(parsed: ParsedTicket): string {
  const price = formatWon(parsed.games.length * PRICE_PER_GAME);
  return `${parsed.games.length}게임 · ${price} · 추첨일 ${formatDrawDate(parsed.round)} (토)`;
}

function toDuplicatedMeta(ticket: Ticket): string {
  return `${ticket.round}회 · ${formatRegisteredDate(ticket.registeredAt)}에 등록했습니다`;
}
