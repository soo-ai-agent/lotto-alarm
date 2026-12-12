import { useState } from 'react';
import { canAskDrawAlert, enableDrawAlert, markDrawAlertAsked } from '../services/drawAlertService';

/** onDone — 답한 뒤 이어서 할 일(저장한 용지의 홈으로 가기) */
type AlertAskState = { isAsking: false } | { isAsking: true; onDone: () => void };

export interface AlertAskView {
  isAsking: boolean;
  /** 물을 차례면 묻는 시트를 열고, 아니면 바로 onDone 을 부른다 */
  ask: (isFirstTicket: boolean, onDone: () => void) => Promise<void>;
  /** OS 권한 창은 '알림 받기' 를 누른 이때 띄운다 */
  onAllow: () => void;
  /** 시트를 닫아도 거절로 본다 — 다시 묻지 않는다 */
  onDecline: () => void;
}

export function useAlertAsk(): AlertAskView {
  const [state, setState] = useState<AlertAskState>({ isAsking: false });

  const finish = (): void => {
    if (state.isAsking) {
      setState({ isAsking: false });
      state.onDone();
    }
  };

  return {
    isAsking: state.isAsking,
    ask: async (isFirstTicket: boolean, onDone: () => void): Promise<void> => {
      if (!(await canAskDrawAlert(isFirstTicket))) {
        onDone();
        return;
      }
      await markDrawAlertAsked();
      setState({ isAsking: true, onDone });
    },
    onAllow: () => void enableDrawAlert().finally(finish),
    onDecline: finish,
  };
}
