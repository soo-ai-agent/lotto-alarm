/**
 * 기기 저장소 키. 값을 바꾸면 이미 설치된 기기의 기록을 잃는다 —
 * 저장 형식을 바꿔야 하면 키를 고치지 말고 `/v2` 로 올린다.
 */
export enum StorageKey {
  TICKETS = 'lotto-log/tickets/v1',
  DRAWS = 'lotto-log/draws/v1',
  ONBOARDING_DONE = 'lotto-log/onboarding-done/v1',
}
