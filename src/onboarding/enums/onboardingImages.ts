import { OnboardingStep } from './onboarding';

/** 실제 앱 화면의 윗부분(375×550pt) — scripts/make-onboarding-shots.js 가 찍어 만든다 */
export const ONBOARDING_SHOT: Record<OnboardingStep, number> = {
  [OnboardingStep.SCAN]: require('../../../assets/onboarding/scan.png'),
  [OnboardingStep.AUTO_CHECK]: require('../../../assets/onboarding/auto-check.png'),
  [OnboardingStep.HISTORY]: require('../../../assets/onboarding/history.png'),
};
