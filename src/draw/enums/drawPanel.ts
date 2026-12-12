/** 홈의 세부 메뉴 탭 — 추첨이 끝난 회차에만 보인다 */
export enum DrawTab {
  NUMBERS = 'NUMBERS',
  PRIZES = 'PRIZES',
}

/** 추첨 현황 패널이 그리는 모양 */
export enum DrawPanelKind {
  /** 판매 마감·추첨까지 남은 시간 */
  COUNTDOWN = 'COUNTDOWN',
  /** 추첨 중·결과 조회 중 — 빈 공 자리 */
  WAITING = 'WAITING',
  /** 당첨번호와 1등 당첨금 */
  NUMBERS = 'NUMBERS',
  /** 등수별 당첨금과 당첨 게임 수 */
  PRIZES = 'PRIZES',
  /** 조회 실패처럼 문장으로 알리는 경우 */
  NOTICE = 'NOTICE',
}
