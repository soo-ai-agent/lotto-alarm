/** 내장 DB 파일 이름. 바꾸면 이미 설치된 기기의 기록을 읽지 못한다 */
export enum DatabaseName {
  MAIN = 'lotto-log.db',
}

export enum SettingKey {
  ONBOARDING_DONE = 'onboarding-done',
  COLOR_MODE = 'color-mode',
  TEXT_SIZE = 'text-size',
}
