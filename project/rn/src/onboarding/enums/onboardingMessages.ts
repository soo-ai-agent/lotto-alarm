import { OnboardingStep } from './onboarding';

export enum SplashMessages {
  VERSION = '버전 {version}',
}

export enum OnboardingMessages {
  SKIP = '건너뛰기',
  NEXT = '다음',
  START = '시작하기',

  SCAN_TITLE = 'QR을 한 번 찍어 두세요',
  SCAN_BODY = '산 용지의 QR 코드를 찍으면 번호가 저장돼요. 당첨금은 실물 용지로 받으니 용지는 보관해 주세요.',

  AUTO_CHECK_TITLE = '결과는 알아서 채워져요',
  AUTO_CHECK_BODY = '추첨이 끝난 뒤 앱을 열면 당첨 여부와 당첨금이 이미 확인돼 있어요.',

  HISTORY_TITLE = '지난 회차도 남아요',
  HISTORY_BODY = '회차를 바꾸면 예전 용지 결과를 다시 볼 수 있어요. 기록은 이 휴대폰에만 저장돼요.',
}

export const ONBOARDING_TITLE: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.SCAN]: OnboardingMessages.SCAN_TITLE,
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_TITLE,
  [OnboardingStep.HISTORY]: OnboardingMessages.HISTORY_TITLE,
};

export const ONBOARDING_BODY: Record<OnboardingStep, OnboardingMessages> = {
  [OnboardingStep.SCAN]: OnboardingMessages.SCAN_BODY,
  [OnboardingStep.AUTO_CHECK]: OnboardingMessages.AUTO_CHECK_BODY,
  [OnboardingStep.HISTORY]: OnboardingMessages.HISTORY_BODY,
};
