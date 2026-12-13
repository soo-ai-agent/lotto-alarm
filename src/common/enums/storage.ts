export enum DatabaseName {
  MAIN = 'lotto-log.db',
}

export enum SettingKey {
  ONBOARDING_DONE = 'onboarding-done',
  COLOR_MODE = 'color-mode',
  TEXT_SIZE = 'text-size',
  /** 추첨 알림을 받을지 이미 물었는가 — 첫 용지를 저장한 뒤 한 번만 묻는다 */
  DRAW_ALERT_ASKED = 'draw-alert-asked',
  /** Android '알람 및 리마인더' 설정 화면을 이미 열어 보였는가 — 알림을 켤 때마다 열지 않는다 */
  EXACT_ALARM_ASKED = 'exact-alarm-asked',
}
