import * as Notifications from 'expo-notifications';

/**
 * OS 알림 창구. 업무 규칙(언제 예약할지·무슨 문구인지)은 services 가 정한다.
 * 여기는 expo-notifications 호출만 감싼다.
 */

/** 예약을 덮어쓸 수 있게 고정 id 를 쓴다 — 회차가 바뀌어도 알림은 하나뿐이다 */
const DRAW_ALERT_ID = 'draw-result';

export function readPermission(): Promise<Notifications.NotificationPermissionsStatus> {
  return Notifications.getPermissionsAsync();
}

export function requestPermission(): Promise<Notifications.NotificationPermissionsStatus> {
  return Notifications.requestPermissionsAsync();
}

export interface WeeklyAlert {
  title: string;
  body: string;
  /** 1 = 일요일 (expo-notifications 규약) */
  weekday: number;
  hour: number;
  minute: number;
}

export async function scheduleWeeklyAlert(alert: WeeklyAlert): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(DRAW_ALERT_ID).catch(() => undefined);
  await Notifications.scheduleNotificationAsync({
    identifier: DRAW_ALERT_ID,
    content: { title: alert.title, body: alert.body },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: alert.weekday,
      hour: alert.hour,
      minute: alert.minute,
    },
  });
}

export async function hasScheduledAlert(): Promise<boolean> {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.some((notification) => notification.identifier === DRAW_ALERT_ID);
}

export function cancelWeeklyAlert(): Promise<void> {
  return Notifications.cancelScheduledNotificationAsync(DRAW_ALERT_ID);
}
