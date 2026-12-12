export enum OnboardingStep {
  SCAN = 'SCAN',
  AUTO_CHECK = 'AUTO_CHECK',
  HISTORY = 'HISTORY',
}

export const ONBOARDING_STEPS: readonly OnboardingStep[] = [
  OnboardingStep.SCAN,
  OnboardingStep.AUTO_CHECK,
  OnboardingStep.HISTORY,
];
