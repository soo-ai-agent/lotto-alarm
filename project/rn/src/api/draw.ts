import { getJson } from '../lib/apiClient';
import type { LottoNumberResponse } from '../types/draw';

const BASE_URL = 'https://www.dhlottery.co.kr/common.do';

export function requestLottoNumber(round: number) {
  return getJson<LottoNumberResponse>(`${BASE_URL}?method=getLottoNumber&drwNo=${round}`);
}
