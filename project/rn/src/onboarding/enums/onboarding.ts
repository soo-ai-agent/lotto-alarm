export enum OnboardingStep {
  SCAN = 'SCAN',
  AUTO_CHECK = 'AUTO_CHECK',
  HISTORY = 'HISTORY',
  LOCAL_ONLY = 'LOCAL_ONLY',
}

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  OnboardingStep.SCAN,
  OnboardingStep.AUTO_CHECK,
  OnboardingStep.HISTORY,
  OnboardingStep.LOCAL_ONLY,
];
