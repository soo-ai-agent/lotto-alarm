export enum DatabaseName {
  MAIN = 'lotto-log.db',
}

export enum SettingKey {
  ONBOARDING_DONE = 'onboarding-done',
  COLOR_MODE = 'color-mode',
  TEXT_SIZE = 'text-size',
  /** 추첨 알림을 받을지 이미 물었는가 — 첫 용지를 저장한 뒤 한 번만 묻는다 */
  DRAW_ALERT_ASKED = 'draw-alert-asked',
}
