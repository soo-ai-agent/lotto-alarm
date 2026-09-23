import { ErrorLevel } from '../enums/results';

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
