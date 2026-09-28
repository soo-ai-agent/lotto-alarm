import {
  cancelWeeklyAlert,
  hasScheduledAlert,
  readPermission,
  requestPermission,
  scheduleWeeklyAlert,
} from '../api/drawAlert';
import { DRAW_ALERT_TIME } from '../../common/lib/round';
import { AlertPermission } from '../enums/alert';
import { DrawAlertMessages } from '../enums/messages';

/**
 * 추첨 결과 알림 규칙.
 *
 * 서버가 없으므로 알림 문구에 당첨 여부를 담을 수 없다 — OS 가 정해진 시각에 띄우는
 * 로컬 알림은 예약 시점에 문구가 확정되기 때문이다. 알림은 "결과가 나왔다"까지만
 * 알리고, 판정은 사용자가 앱을 열었을 때 useDrawCheck 가 한다.
 */

interface PermissionResponse {
  granted: boolean;
  canAskAgain: boolean;
}

function toPermission(response: PermissionResponse): AlertPermission {
  if (response.granted) {
    return AlertPermission.GRANTED;
  }
  return response.canAskAgain ? AlertPermission.UNDETERMINED : AlertPermission.DENIED;
}

export async function loadAlertPermission(): Promise<AlertPermission> {
  return toPermission(await readPermission());
}

/** 허용되면 곧바로 주간 예약까지 건다 — 허용만 하고 알림이 안 오는 상태를 만들지 않는다 */
export async function enableDrawAlert(): Promise<AlertPermission> {
  const permission = toPermission(await requestPermission());
  if (permission === AlertPermission.GRANTED) {
    await scheduleWeeklyAlert({
      title: DrawAlertMessages.NOTIFICATION_TITLE,
      body: DrawAlertMessages.NOTIFICATION_BODY,
      weekday: DRAW_ALERT_TIME.weekday,
      hour: DRAW_ALERT_TIME.hour,
      minute: DRAW_ALERT_TIME.minute,
    });
  }
  return permission;
}

export function isDrawAlertScheduled(): Promise<boolean> {
  return hasScheduledAlert();
}

/** 권한은 앱에서 거둘 수 없다 — 예약만 지운다 */
export function disableDrawAlert(): Promise<void> {
  return cancelWeeklyAlert();
}
