import { useCallback } from 'react';
import { handleServiceError, type HandledError } from '../services/serviceErrorHandler';

/** 위 함수의 얇은 React 래퍼 */
export function useServiceErrorHandler(): (error: unknown, fallbackMessage: string) => HandledError {
  return useCallback(handleServiceError, []);
}
