import { OnboardingStep } from './onboarding';

// 그림과 비율(image-sizes.json)은 scripts/make-onboarding-shots.js 가 실제 앱 화면을 찍어 만든다
const IMAGE_RATIO: Record<string, number> = require('../../../assets/onboarding/image-sizes.json');

export interface OnboardingShot {
  source: number;
  aspectRatio: number;
}

/** LOCAL_ONLY 단계는 보여 줄 화면이 없어 점 목록을 대신 그린다 */
type StepWithShot = Exclude<OnboardingStep, OnboardingStep.LOCAL_ONLY>;

export const ONBOARDING_SHOT: Record<StepWithShot, OnboardingShot> = {
  [OnboardingStep.SCAN]: {
    source: require('../../../assets/onboarding/scan.png'),
    aspectRatio: IMAGE_RATIO[OnboardingStep.SCAN],
  },
  [OnboardingStep.AUTO_CHECK]: {
    source: require('../../../assets/onboarding/auto-check.png'),
    aspectRatio: IMAGE_RATIO[OnboardingStep.AUTO_CHECK],
  },
  [OnboardingStep.HISTORY]: {
    source: require('../../../assets/onboarding/history.png'),
    aspectRatio: IMAGE_RATIO[OnboardingStep.HISTORY],
  },
};
