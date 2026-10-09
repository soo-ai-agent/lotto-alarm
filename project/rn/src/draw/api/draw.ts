import { getJson, type ApiResult } from '../../common/lib/apiClient';
import type { Lt645Response } from '../types/draw';

const BASE_URL: string = 'https://www.dhlottery.co.kr/lt645/selectPstLt645InfoNew.do';

export function requestDraw(round: number): Promise<ApiResult<Lt645Response>> {
  return getJson<Lt645Response>(`${BASE_URL}?srchDir=center&srchLtEpsd=${round}`);
}
