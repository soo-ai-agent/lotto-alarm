/** 화면 이동에 쓰는 화면 이름. `src/app/App.tsx` 의 Stack.Screen 선언과 같다. 화면 이름 문자열은 여기 밖에 두지 않는다 */
export enum Route {
  BOOTSTRAP = 'bootstrap',
  ONBOARDING = 'onboarding',
  HOME = 'home',
  SCAN = 'scan',
  MANUAL = 'manual',
  HISTORY = 'history',
  UNAVAILABLE = 'unavailable',
  TICKET = 'ticket',
}
