import { useCallback } from 'react';
import { useCameraPermissions } from 'expo-camera';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets, registerScanned, type RegisterOutcome } from '../../ticket/services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import { formatWon, PRICE_PER_GAME } from '../../common/lib/lottoRules';
import { formatDrawDate, formatRegisteredDate } from '../../common/lib/round';
import { RegisterTicketResult } from '../../common/enums/results';
import { ScanSheetMessages } from '../enums/messages';
import { TicketResultMessages } from '../../ticket/enums/messages';
import { notify } from '../../common/lib/notify';
import { ScanSheet } from '../enums/scan';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { ParsedTicket } from '../../ticket/lib/ticketQr';
import type { Game, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { useScanResult, type ScanResult, type ScanSheetState } from './useScanResult';

export interface ConfirmSheetView {
  isVisible: boolean;
  title: string;
  meta: string;
  games: Game[];
  onRescan: () => void;
  onSave: () => void;
}

export interface DuplicatedSheetView {
  isVisible: boolean;
  title: string;
  meta: string;
  onOpenExisting: () => void;
  onClose: () => void;
}

export interface ScanView {
  isPermissionDenied: boolean;
  onAllowCamera: () => void;
  frame: { guideMessage: string; unparsedCode: string };
  confirmSheet: ConfirmSheetView;
  duplicatedSheet: DuplicatedSheetView;
  onScanned: (raw: string) => void;
  onOpenManual: () => void;
  onClose: () => void;
}

export function useScan(): ScanView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.SCAN>>();
  const [permission, requestPermission] = useCameraPermissions();
  const scanResult: ScanResult = useScanResult();
  const sheetState: ScanSheetState = scanResult.sheetState;

  const save = useCallback(
    async (parsed: ParsedTicket): Promise<void> => {
      const tickets: Ticket[] = await loadTickets();
      const outcome: RegisterOutcome = await registerScanned(parsed, tickets);
      if (outcome.result !== RegisterTicketResult.OK) {
        notify.info(TicketResultMessages.DUPLICATED);
        return;
      }
      notify.info(TicketResultMessages.SAVED);
      showInterstitialIfReady();
      navigation.replace(Route.HOME, { round: outcome.ticket.round, registeredTicketId: outcome.ticket.id });
    },
    [navigation],
  );

  let confirmTitle: string = '';
  let confirmMeta: string = '';
  let confirmGames: Game[] = [];
  if (sheetState.sheet === ScanSheet.CONFIRM_SAVE) {
    confirmTitle = fillMessage(ScanSheetMessages.CONFIRM_TITLE, { round: sheetState.scanned.round });
    confirmMeta = toConfirmMeta(sheetState.scanned);
    confirmGames = sheetState.scanned.games;
  }
  let duplicatedMeta: string = '';
  if (sheetState.sheet === ScanSheet.CONFIRM_DUPLICATED) {
    duplicatedMeta = toDuplicatedMeta(sheetState.duplicated);
  }

  return {
    isPermissionDenied: permission !== null && !permission.granted,
    onAllowCamera: () => void requestPermission(),
    frame: { guideMessage: scanResult.guideMessage, unparsedCode: scanResult.unparsedCode },
    confirmSheet: {
      isVisible: sheetState.sheet === ScanSheet.CONFIRM_SAVE,
      title: confirmTitle,
      meta: confirmMeta,
      games: confirmGames,
      onRescan: scanResult.onCloseSheet,
      onSave: () => {
        if (sheetState.sheet === ScanSheet.CONFIRM_SAVE) {
          void save(sheetState.scanned);
        }
      },
    },
    duplicatedSheet: {
      isVisible: sheetState.sheet === ScanSheet.CONFIRM_DUPLICATED,
      title: TicketResultMessages.DUPLICATED,
      meta: duplicatedMeta,
      onOpenExisting: () => {
        if (sheetState.sheet === ScanSheet.CONFIRM_DUPLICATED) {
          const duplicated: Ticket = sheetState.duplicated;
          navigation.replace(Route.HOME, { round: duplicated.round, ticketId: duplicated.id });
        }
      },
      onClose: scanResult.onCloseSheet,
    },
    onScanned: scanResult.onScanned,
    onOpenManual: () => navigation.navigate(Route.MANUAL, params),
    onClose: () => navigation.goBack(),
  };
}

function toConfirmMeta(parsed: ParsedTicket): string {
  const price: string = formatWon(parsed.games.length * PRICE_PER_GAME);
  return fillMessage(ScanSheetMessages.CONFIRM_META, {
    gameCount: parsed.games.length,
    price,
    drawDate: formatDrawDate(parsed.round),
  });
}

function toDuplicatedMeta(ticket: Ticket): string {
  return fillMessage(ScanSheetMessages.DUPLICATED_META, {
    round: ticket.round,
    registeredDate: formatRegisteredDate(ticket.registeredAt),
  });
}
