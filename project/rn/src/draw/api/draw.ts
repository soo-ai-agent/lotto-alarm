import { getJson } from '../../common/lib/apiClient';
import type { Lt645Response } from '../types/draw';

const BASE_URL = 'https://www.dhlottery.co.kr/lt645/selectPstLt645InfoNew.do';

export function requestDraw(round: number) {
  return getJson<Lt645Response>(`${BASE_URL}?srchDir=center&srchLtEpsd=${round}`);
}
