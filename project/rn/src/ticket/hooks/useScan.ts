import { useCallback, useRef, useState } from 'react';
import { useCameraPermissions } from 'expo-camera';
import { useNavigation } from '@react-navigation/native';
import { inspectQr, loadTickets, registerScanned } from '../services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import { formatWon, PRICE_PER_GAME } from '../../common/lib/lottoRules';
import { formatDrawDate, formatRegisteredDate } from '../../common/lib/round';
import { RegisterTicketResult } from '../../common/enums/results';
import { CameraResultMessages, ScanConfirmMessages, TicketResultMessages } from '../enums/messages';
import { fillMessage } from '../../common/lib/fillMessage';
import { notify } from '../../common/lib/notify';
import { ScanSheet } from '../enums/scan';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { ParsedTicket } from '../lib/ticketQr';
import type { Game, Ticket } from '../../common/types/lotto';

export interface ScanView {
  sheet: ScanSheet;
  /** 권한을 아직 묻지 않았을 때는 카메라를 그대로 띄운다 */
  isPermissionDenied: boolean;
  onAllowCamera: () => void;
  guideMessage: string;
  confirmTitle: string;
  confirmMeta: string;
  confirmGames: Game[];
  duplicatedTitle: string;
  duplicatedMeta: string;
  /** 파싱에 실패한 QR 원문. 개발 빌드에서만 채운다 — 실물 용지 형식을 확인하는 용도 */
  unparsedCode: string;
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
  const [permission, requestPermission] = useCameraPermissions();
  const [sheet, setSheet] = useState<ScanSheet>(ScanSheet.NONE);
  /** 확인 시트에 띄운 인식 결과. 저장 전까지는 기기에 쓰지 않는다 */
  const [scanned, setScanned] = useState<ParsedTicket | null>(null);
  const [duplicated, setDuplicated] = useState<Ticket | null>(null);
  const [guideMessage, setGuideMessage] = useState<string>(CameraResultMessages.GUIDE_SUB);
  const [unparsedCode, setUnparsedCode] = useState('');
  const isBusy = useRef(false);

  const inspect = useCallback(async (raw: string): Promise<void> => {
    const outcome = inspectQr(raw, await loadTickets());

    if (outcome.result === RegisterTicketResult.DUPLICATED) {
      setDuplicated(outcome.duplicatedTicket);
      setSheet(ScanSheet.CONFIRM_DUPLICATED);
      return;
    }
    if (outcome.result === RegisterTicketResult.FUTURE_ROUND) {
      setGuideMessage(CameraResultMessages.FUTURE_ROUND);
      isBusy.current = false;
      return;
    }
    if (outcome.result !== RegisterTicketResult.OK || outcome.parsed === null) {
      setGuideMessage(CameraResultMessages.NOT_A_TICKET);
      setUnparsedCode(__DEV__ ? raw : '');
      isBusy.current = false;
      return;
    }

    setGuideMessage(CameraResultMessages.GUIDE_SUB);
    setUnparsedCode('');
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
    isPermissionDenied: permission !== null && !permission.granted,
    onAllowCamera: () => void requestPermission(),
    confirmTitle:
      scanned === null ? '' : fillMessage(ScanConfirmMessages.TITLE, { round: String(scanned.round) }),
    confirmMeta: scanned === null ? '' : toConfirmMeta(scanned),
    confirmGames: scanned?.games ?? [],
    duplicatedTitle: TicketResultMessages.DUPLICATED,
    duplicatedMeta: duplicated === null ? '' : toDuplicatedMeta(duplicated),
    guideMessage,
    unparsedCode,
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
  return fillMessage(ScanConfirmMessages.META, {
    gameCount: String(parsed.games.length),
    price,
    drawDate: formatDrawDate(parsed.round),
  });
}

function toDuplicatedMeta(ticket: Ticket): string {
  return fillMessage(ScanConfirmMessages.DUPLICATED_META, {
    round: String(ticket.round),
    registeredDate: formatRegisteredDate(ticket.registeredAt),
  });
}
