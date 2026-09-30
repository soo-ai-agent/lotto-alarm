import { OnboardingStep } from './onboarding';

/**
 * 단계별 화면 캡처. 그림과 비율(image-sizes.json)은 `scripts/make-onboarding-shots.js` 가
 * 실제 앱 화면을 찍어 만든다 — 화면 디자인이 바뀌면 그 스크립트를 다시 돌리는 것으로 교체된다.
 *
 * 캡처가 없는 단계(`LOCAL_ONLY` — 보여 줄 화면이 아니라 약속이다)는 null 이고, 화면이 점 목록을 대신 그린다.
 */
const IMAGE_RATIO: Record<string, number> = require('../../../assets/onboarding/image-sizes.json');

export interface OnboardingShot {
  source: number;
  /** 가로÷세로. 잘라 낸 크기 그대로여야 그림이 눌리지 않는다 */
  aspectRatio: number;
}

export const ONBOARDING_SHOT: Record<OnboardingStep, OnboardingShot | null> = {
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
  [OnboardingStep.LOCAL_ONLY]: null,
};
