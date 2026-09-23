import { useCallback } from 'react';
import { handleServiceError, type HandledError } from '../services/serviceErrorHandler';

export function useServiceErrorHandler(): (error: unknown, fallbackMessage: string) => HandledError {
  return useCallback(handleServiceError, []);
}
