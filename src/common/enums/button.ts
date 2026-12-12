export enum ButtonKind {
  /** 화면의 주요 행동 하나 */
  PRIMARY = 'PRIMARY',
  /** 삭제 확인 시트의 삭제 */
  DANGER = 'DANGER',
  /** 주요 버튼 아래의 두 번째 선택지 — 취소 */
  PLAIN = 'PLAIN',
  /** 주요 버튼 아래의 다른 길 — 다시 찍기, 번호 직접 입력 */
  LINK = 'LINK',
  /** 거절하는 선택지 — 괜찮아요 */
  QUIET = 'QUIET',
}
