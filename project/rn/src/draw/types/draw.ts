/**
 * 동행복권 회차 조회 응답. 필드 이름은 서버 계약 그대로 둔다.
 * 사이트 개편으로 옛 `common.do?method=getLottoNumber` 는 폐기됐고 이 형식이 되었다.
 */
export interface Lt645DrawItem {
  /** 회차 */
  ltEpsd: number;
  /** 추첨일. `20260808` 처럼 숫자로 온다 */
  ltRflYmd: number;
  tm1WnNo: number;
  tm2WnNo: number;
  tm3WnNo: number;
  tm4WnNo: number;
  tm5WnNo: number;
  tm6WnNo: number;
  bnsWnNo: number;
  /**
   * 1~5등 1게임당 당첨금. 회차마다 달라 서버만 아는 값이다.
   * // ponytail: 화면에 1~3등 당첨금을 쓸지 정해지지 않아 아직 읽지 않는다
   */
  rnk1WnAmt: number;
  rnk2WnAmt: number;
  rnk3WnAmt: number;
}

export interface Lt645Response {
  /** 정상 응답에서도 null 로 온다 — 실패를 이 값으로 판별하지 않는다 */
  resultCode: string | null;
  resultMessage: string | null;
  /** 아직 추첨하지 않았거나 없는 회차면 빈 배열 */
  data: { list: Lt645DrawItem[] };
}
