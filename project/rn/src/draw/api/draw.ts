import { getJson } from '../../common/lib/apiClient';
import type { Lt645Response } from '../types/draw';

const BASE_URL = 'https://www.dhlottery.co.kr/lt645/selectPstLt645InfoNew.do';

/** `srchDir` 은 사이트가 이전/다음 회차를 오갈 때 쓰는 값이다. 한 회차만 받을 때는 center */
export function requestDraw(round: number) {
  return getJson<Lt645Response>(`${BASE_URL}?srchDir=center&srchLtEpsd=${round}`);
}
