import React from 'react';
import { BottomSheet } from '../../common/components/BottomSheet';
import { AlertAsk } from './AlertAsk';
import type { AlertAskView } from '../hooks/useAlertAsk';

type AlertAskSheetProps = Pick<AlertAskView, 'isAsking' | 'onAllow' | 'onDecline'>;

export function AlertAskSheet({ isAsking, onAllow, onDecline }: AlertAskSheetProps): React.ReactElement {
  return (
    <BottomSheet isVisible={isAsking} isTall={false} onClose={onDecline}>
      <AlertAsk onAllow={onAllow} onDecline={onDecline} />
    </BottomSheet>
  );
}
