/** 스캔 화면의 아래 시트가 보여 주는 내용 */
export enum ScanSheet {
  NONE = 'NONE',
  CONFIRM_SAVE = 'CONFIRM_SAVE',
  /** 첫 용지를 저장한 직후 — 같은 시트가 알림 묻기로 바뀐다 */
  ASK_ALERT = 'ASK_ALERT',
  CONFIRM_DUPLICATED = 'CONFIRM_DUPLICATED',
}
