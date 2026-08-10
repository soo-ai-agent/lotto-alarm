import { OnboardingStep } from './onboarding';

/** 온보딩 문장. 화면에 인라인 문자열을 쓰지 않는다 */
export enum OnboardingMessages {
  SKIP = '건너뛰기',
  NEXT = '다음',
  START = '시작하기',

  AUTO_CHECK_TITLE = '한 번 스캔해 두면\n확인할 일이 없어요',
  AUTO_CHECK_BODY = '용지 QR을 등록하면 추첨 후 앱을 열 때\n당첨 여부가 이미 채워져 있습니다.',

  LOCAL_ONLY_TITLE = '기록은 이 기기에만\n남습니다',
  LOCAL_ONLY_BODY = '계정도 서버도 없습니다. 카메라는 용지 QR을\n읽을 때만 사용합니다.',
  LOCAL_ONLY_POINT_NO_ACCOUNT = '로그인·회원가입 없음',
  LOCAL_ONLY_POINT_ON_DEVICE = '티켓과 결과는 기기 안에만 저장',
  LOCAL_ONLY_POINT_CAMERA = '카메라 권한은 스캔할 때만 요청',

  SAMPLE_CAPTION = '1236회 · 8월 8일 추첨',
  SAMPLE_RESULT = '5등 5,000원',
}

export const ONBOARDING_TITLE: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_TITLE,
  [OnboardingStep.LOCAL_ONLY]: OnboardingMessages.LOCAL_ONLY_TITLE,
};

export const ONBOARDING_BODY: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_BODY,
  [OnboardingStep.LOCAL_ONLY]: OnboardingMessages.LOCAL_ONLY_BODY,
};

export const LOCAL_ONLY_POINTS: readonly OnboardingMessages[] = [
  OnboardingMessages.LOCAL_ONLY_POINT_NO_ACCOUNT,
  OnboardingMessages.LOCAL_ONLY_POINT_ON_DEVICE,
  OnboardingMessages.LOCAL_ONLY_POINT_CAMERA,
];
