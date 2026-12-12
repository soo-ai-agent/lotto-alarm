import { useEffect, useState } from 'react';
import { AppState, Linking } from 'react-native';
import { useCameraPermissions } from 'expo-camera';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets, registerScanned, type RegisterOutcome } from '../../ticket/services/ticketService';
import { useAlertAsk, type AlertAskView } from '../../alert/hooks/useAlertAsk';
import { useScanResult, type ScanResult, type ScannedState } from './useScanResult';
import { toConfirmMeta, toDuplicatedMeta } from '../lib/scanSheet';
import { fillMessage } from '../../common/lib/fillMessage';
import { RegisterTicketResult } from '../../common/enums/results';
import { ScanConfirmMessages } from '../enums/messages';
import { ScanSheet } from '../enums/scan';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { ParsedTicket } from '../../ticket/lib/ticketQr';
import type { Game, Ticket } from '../../common/types/lotto';

export type ScanSheetView =
  | { sheet: ScanSheet.NONE }
  | {
    sheet: ScanSheet.CONFIRM_SAVE; title: string; meta: string; games: Game[]; onSave: () => void;
    onRescan: () => void;
  }
  | { sheet: ScanSheet.ASK_ALERT; onAllow: () => void; onDecline: () => void }
  | { sheet: ScanSheet.CONFIRM_DUPLICATED; meta: string; onOpenHome: () => void; onScanAnother: () => void };

export interface ScanView {
  isPermissionDenied: boolean;
  frame: { guideMessage: string; unparsedCode: string };
  sheet: ScanSheetView;
  /** 시트 바깥을 누르거나 뒤로 가기를 눌렀을 때 — 떠 있는 시트의 두 번째 선택지와 같다 */
  onDismissSheet: () => void;
  onScanned: (raw: string) => void;
  onOpenManual: () => void;
  onOpenDeviceSettings: () => void;
  onClose: () => void;
}

export function useScan(): ScanView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.SCAN>>();
  const [permission, requestPermission, getPermission] = useCameraPermissions();
  const [hasAskedPermission, setHasAskedPermission] = useState(false);
  const scanResult: ScanResult = useScanResult();
  const alertAsk: AlertAskView = useAlertAsk();
  const scannedState: ScannedState = scanResult.scannedState;

  const canAskPermission: boolean = permission !== null && !permission.granted && permission.canAskAgain;
  useEffect(() => {
    // 처음 들어오면 OS 권한 창부터 띄운다 — 안내 화면은 거부한 뒤에만 보인다
    if (canAskPermission && !hasAskedPermission) {
      void requestPermission().finally(() => setHasAskedPermission(true));
    }
  }, [canAskPermission, hasAskedPermission, requestPermission]);

  useEffect(() => {
    // 휴대폰 설정에서 권한을 켜고 돌아오면 다시 읽는다
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        void getPermission();
      }
    });
    return () => subscription.remove();
  }, [getPermission]);

  const save = async (scanned: ParsedTicket): Promise<void> => {
    const tickets: Ticket[] = await loadTickets();
    const outcome: RegisterOutcome = await registerScanned(scanned, tickets);
    if (outcome.result !== RegisterTicketResult.OK) {
      // 확인 시트를 띄운 사이 같은 용지가 저장된 경우뿐이다 — 시트를 닫고 다시 찍게 한다
      scanResult.onCloseSheet();
      return;
    }
    const saved: Ticket = outcome.ticket;
    await alertAsk.ask(tickets.length === 0, () => {
      navigation.replace(Route.HOME, { round: saved.round, registeredTicketId: saved.id });
    });
  };

  let sheet: ScanSheetView = { sheet: ScanSheet.NONE };
  let onDismissSheet: () => void = scanResult.onCloseSheet;
  if (scannedState.sheet === ScanSheet.CONFIRM_SAVE) {
    const scanned: ParsedTicket = scannedState.scanned;
    sheet = {
      sheet: ScanSheet.CONFIRM_SAVE,
      title: fillMessage(ScanConfirmMessages.TITLE, { round: scanned.round }),
      meta: toConfirmMeta(scanned, new Date()),
      games: scanned.games,
      onSave: () => void save(scanned),
      onRescan: scanResult.onCloseSheet,
    };
  }
  if (scannedState.sheet === ScanSheet.CONFIRM_DUPLICATED) {
    const duplicated: Ticket = scannedState.duplicated;
    sheet = {
      sheet: ScanSheet.CONFIRM_DUPLICATED,
      meta: toDuplicatedMeta(duplicated),
      onOpenHome: () => navigation.replace(Route.HOME, { round: duplicated.round, ticketId: duplicated.id }),
      onScanAnother: scanResult.onCloseSheet,
    };
  }
  if (alertAsk.isAsking) {
    sheet = { sheet: ScanSheet.ASK_ALERT, onAllow: alertAsk.onAllow, onDecline: alertAsk.onDecline };
    onDismissSheet = alertAsk.onDecline;
  }

  return {
    isPermissionDenied: permission !== null && !permission.granted && (!permission.canAskAgain || hasAskedPermission),
    frame: { guideMessage: scanResult.guideMessage, unparsedCode: scanResult.unparsedCode },
    sheet,
    onDismissSheet,
    onScanned: scanResult.onScanned,
    onOpenManual: () => navigation.navigate(Route.MANUAL, params),
    onOpenDeviceSettings: () => void Linking.openSettings(),
    onClose: () => navigation.goBack(),
  };
}
