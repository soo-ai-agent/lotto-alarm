import { notify } from '../lib/notify';
import { ErrorLevel } from '../enums/results';
import { ServiceError } from './ServiceError';

export interface HandledError {
  message: string;
  /** 인라인 표시가 필요한 경우에만 채운다 */
  inlineMessage: string | null;
}

/**
 * 에러 판정 전부. React 를 모른다.
 * INLINE 은 화면이 직접 그리도록 문장만 돌려주고, NOTIFY 는 여기서 알린다.
 */
export function handleServiceError(error: unknown, fallbackMessage: string): HandledError {
  if (error instanceof ServiceError) {
    if (error.level === ErrorLevel.NOTIFY) {
      notify.info(error.message);
      return { message: error.message, inlineMessage: null };
    }
    return { message: error.message, inlineMessage: error.message };
  }
  // 라이브러리·런타임이 던지는 값은 모양을 보장할 수 없어 unknown 으로 받는다
  return { message: fallbackMessage, inlineMessage: fallbackMessage };
}
