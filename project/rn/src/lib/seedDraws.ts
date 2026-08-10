import type { DrawByRound } from '../types/lotto';

/**
 * 앱에 심어 두는 회차 결과.
 * 설치 직후·비행기 모드에서도 지난 회차 당첨번호와 판정이 동작해야 하므로,
 * 조회 없이도 아는 회차를 기기에 함께 배포한다.
 * 저장소에 조회 결과가 있으면 그쪽이 이긴다 (drawService.loadDraws).
 */
export const SEED_DRAWS: DrawByRound = {
  1235: { round: 1235, drawDate: '2026-08-01', numbers: [6, 7, 11, 15, 39, 43], bonus: 20 },
  1236: { round: 1236, drawDate: '2026-08-08', numbers: [12, 18, 21, 29, 34, 38], bonus: 10 },
};
