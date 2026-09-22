/** 화면 이동에 쓰는 경로. `app/` 의 파일 이름과 같다. 경로 문자열은 여기 밖에 두지 않는다 */
export enum Route {
  ONBOARDING = '/onboarding',
  HOME = '/home',
  SCAN = '/scan',
  MANUAL = '/manual',
  HISTORY = '/history',
  UNAVAILABLE = '/unavailable',
}

/** 티켓 상세만 동적 구간(`app/ticket/[id].tsx`)이라 조립해서 쓴다 */
export function ticketRoute(id: string): string {
  return `/ticket/${id}`;
}
