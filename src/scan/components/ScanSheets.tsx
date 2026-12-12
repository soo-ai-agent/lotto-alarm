import React from 'react';
import { BottomSheet } from '../../common/components/BottomSheet';
import { AlertAsk } from '../../alert/components/AlertAsk';
import { ScanConfirm } from './ScanConfirm';
import { ScanDuplicated } from './ScanDuplicated';
import { ScanSheet } from '../enums/scan';
import type { ScanSheetView } from '../hooks/useScan';

interface ScanSheetsProps {
  sheet: ScanSheetView;
  onDismiss: () => void;
}

/** 스캔 화면의 아래 시트 하나 — 저장하면 닫았다 다시 올리지 않고 같은 시트의 내용만 알림 묻기로 바꾼다 */
export function ScanSheets({ sheet, onDismiss }: ScanSheetsProps): React.ReactElement {
  return (
    <BottomSheet isVisible={sheet.sheet !== ScanSheet.NONE} isTall={false} onClose={onDismiss}>
      {sheet.sheet === ScanSheet.CONFIRM_SAVE && <ScanConfirm {...sheet} />}
      {sheet.sheet === ScanSheet.ASK_ALERT && <AlertAsk onAllow={sheet.onAllow} onDecline={sheet.onDecline} />}
      {sheet.sheet === ScanSheet.CONFIRM_DUPLICATED && <ScanDuplicated {...sheet} />}
    </BottomSheet>
  );
}
