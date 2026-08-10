export enum ErrorLevel {
  /** 화면 안에 인라인으로 표시. 팝업 금지 */
  INLINE = 'INLINE',
  /** 알림 창구로 표시 */
  NOTIFY = 'NOTIFY',
}

/** 진짜 실패. 예상된 비정상 분기는 결과 enum 으로 돌려준다 */
export class ServiceError extends Error {
  constructor(
    message: string,
    readonly level: ErrorLevel = ErrorLevel.INLINE,
    /** 원인 없이 발생하는 경우가 있어 없음을 허용한다 */
    readonly cause?: unknown,
  ) {
    super(message);
    this.name = 'ServiceError';
  }
}
