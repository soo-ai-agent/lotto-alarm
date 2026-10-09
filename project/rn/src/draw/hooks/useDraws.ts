import { loadDraws, loadOrFetchDraws } from '../services/drawService';

export function useDraws() {
  return { loadDraws, loadOrFetchDraws };
}
