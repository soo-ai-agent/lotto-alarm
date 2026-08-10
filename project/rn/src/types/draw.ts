/** 동행복권 응답. 필드 이름은 서버 계약 그대로 둔다 */
export interface LottoNumberResponse {
  returnValue: 'success' | 'fail';
  drwNo: number;
  drwNoDate: string;
  bnusNo: number;
  drwtNo1: number;
  drwtNo2: number;
  drwtNo3: number;
  drwtNo4: number;
  drwtNo5: number;
  drwtNo6: number;
}
