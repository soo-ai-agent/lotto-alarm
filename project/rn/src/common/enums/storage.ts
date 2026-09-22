/** 내장 DB 파일 이름. 바꾸면 이미 설치된 기기의 기록을 읽지 못한다 */
export enum DatabaseName {
  MAIN = 'lotto-log.db',
}

/** settings 테이블의 키 */
export enum SettingKey {
  ONBOARDING_DONE = 'onboarding-done',
}
