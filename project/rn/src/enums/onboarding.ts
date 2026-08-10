/** 온보딩 단계. 순서를 바꾸면 화면 순서가 바뀐다 */
export enum OnboardingStep {
  AUTO_CHECK = 'AUTO_CHECK',
  LOCAL_ONLY = 'LOCAL_ONLY',
}

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  OnboardingStep.AUTO_CHECK,
  OnboardingStep.LOCAL_ONLY,
];
