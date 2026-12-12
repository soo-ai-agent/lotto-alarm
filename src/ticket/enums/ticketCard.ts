/** 게임 줄 오른쪽 결과 칸의 모양 */
export enum GameResultKind {
  /** 추첨 전·조회 중 — 비워 둔다 */
  PENDING = 'PENDING',
  /** 낙첨 — 회색 글자만 */
  NO_MATCH = 'NO_MATCH',
  /** 3~5등 — 노랑 표시 */
  PRIZE = 'PRIZE',
  /** 1·2등 — 파랑 표시. 가장 강한 강조는 여기에만 쓴다(isHighlightRank) */
  TOP_PRIZE = 'TOP_PRIZE',
}
