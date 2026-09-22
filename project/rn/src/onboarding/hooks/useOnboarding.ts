import { useCallback, useState } from 'react';
import { useRouter } from 'expo-router';
import { ONBOARDING_STEPS, OnboardingStep } from '../enums/onboarding';
import { ONBOARDING_BODY, ONBOARDING_TITLE, OnboardingMessages } from '../enums/onboardingMessages';
import { completeOnboarding } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';

export interface OnboardingView {
  step: OnboardingStep;
  stepLabel: string;
  title: string;
  body: string;
  isLastStep: boolean;
  ctaLabel: string;
  skipLabel: string;
  dots: { isActive: boolean }[];
  onNext: () => void;
  onSkip: () => void;
}

export function useOnboarding(): OnboardingView {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  const finish = useCallback(async (): Promise<void> => {
    await completeOnboarding();
    router.replace(Route.HOME);
  }, [router]);

  const step = ONBOARDING_STEPS[index];
  const isLastStep = index === ONBOARDING_STEPS.length - 1;

  return {
    step,
    stepLabel: `STEP ${index + 1} / ${ONBOARDING_STEPS.length}`,
    title: ONBOARDING_TITLE[step],
    body: ONBOARDING_BODY[step],
    isLastStep,
    ctaLabel: isLastStep ? OnboardingMessages.START : OnboardingMessages.NEXT,
    skipLabel: OnboardingMessages.SKIP,
    dots: ONBOARDING_STEPS.map((_, dotIndex) => ({ isActive: dotIndex === index })),
    onNext: () => {
      if (isLastStep) void finish();
      else setIndex(index + 1);
    },
    onSkip: () => void finish(),
  };
}
