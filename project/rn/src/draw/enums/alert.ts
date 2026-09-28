export enum AlertPermission {
  /** 아직 물어본 적 없다 — 요청 카드를 보여준다 */
  UNDETERMINED = 'UNDETERMINED',
  GRANTED = 'GRANTED',
  /** 거부했다. 앱에서 다시 물을 수 없어 기기 설정으로 안내한다 */
  DENIED = 'DENIED',
}
