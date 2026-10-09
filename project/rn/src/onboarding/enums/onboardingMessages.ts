import { OnboardingStep } from './onboarding';

export enum SplashMessages {
  VERSION = 'v{version}',
}

export enum OnboardingStepMessages {
  PROGRESS = 'STEP {current} / {total}',
}

export enum OnboardingMessages {
  SKIP = '건너뛰기',
  NEXT = '다음',
  START = '시작하기',

  SCAN_TITLE = '용지 QR을\n한 번 찍어 두세요',
  SCAN_BODY = '용지 하단의 QR 코드를 비추면\n번호가 그대로 등록됩니다.',

  AUTO_CHECK_TITLE = '추첨이 끝나면\n결과가 채워져 있어요',
  AUTO_CHECK_BODY = '앱을 열 때 당첨 여부가 이미 확인돼 있습니다.\n맞힌 번호는 색으로 표시됩니다.',

  HISTORY_TITLE = '지난 회차도\n그대로 남습니다',
  HISTORY_BODY = '등록한 회차는 목록에서 바로 찾을 수 있고,\n당첨금도 함께 보입니다.',

  LOCAL_ONLY_TITLE = '기록은 이 기기에만\n남습니다',
  LOCAL_ONLY_BODY = '계정도 서버도 없습니다. 카메라는 용지 QR을\n읽을 때만 사용합니다.',
  LOCAL_ONLY_POINT_NO_ACCOUNT = '로그인·회원가입 없음',
  LOCAL_ONLY_POINT_ON_DEVICE = '용지와 결과는 기기 안에만 저장',
  LOCAL_ONLY_POINT_CAMERA = '카메라 권한은 스캔할 때만 요청',
}

export const ONBOARDING_TITLE: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.SCAN]: OnboardingMessages.SCAN_TITLE,
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_TITLE,
  [OnboardingStep.HISTORY]: OnboardingMessages.HISTORY_TITLE,
  [OnboardingStep.LOCAL_ONLY]: OnboardingMessages.LOCAL_ONLY_TITLE,
};

export const ONBOARDING_BODY: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.SCAN]: OnboardingMessages.SCAN_BODY,
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_BODY,
  [OnboardingStep.HISTORY]: OnboardingMessages.HISTORY_BODY,
  [OnboardingStep.LOCAL_ONLY]: OnboardingMessages.LOCAL_ONLY_BODY,
};

export const LOCAL_ONLY_POINTS: readonly OnboardingMessages[] = [
  OnboardingMessages.LOCAL_ONLY_POINT_NO_ACCOUNT,
  OnboardingMessages.LOCAL_ONLY_POINT_ON_DEVICE,
  OnboardingMessages.LOCAL_ONLY_POINT_CAMERA,
];
