import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { ONBOARDING_STEPS, OnboardingStep } from '../enums/onboarding';
import { ONBOARDING_BODY, ONBOARDING_TITLE, OnboardingMessages, OnboardingStepMessages } from '../enums/onboardingMessages';
import { completeOnboarding } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import { fillMessage } from '../../common/lib/fillMessage';

export interface OnboardingView {
  step: OnboardingStep;
  stepLabel: string;
  title: string;
  body: string;
  ctaLabel: string;
  skipLabel: string;
  dots: { isActive: boolean }[];
  onNext: () => void;
  onSkip: () => void;
}

export function useOnboarding(): OnboardingView {
  const navigation = useNavigation<StackNavigation>();
  const [index, setIndex] = useState(0);

  const finish = useCallback(async (): Promise<void> => {
    await completeOnboarding();
    navigation.replace(Route.HOME);
  }, [navigation]);

  const step = ONBOARDING_STEPS[index];
  const isLastStep = index === ONBOARDING_STEPS.length - 1;

  return {
    step,
    stepLabel: fillMessage(OnboardingStepMessages.PROGRESS, {
      current: String(index + 1),
      total: String(ONBOARDING_STEPS.length),
    }),
    title: ONBOARDING_TITLE[step],
    body: ONBOARDING_BODY[step],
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
