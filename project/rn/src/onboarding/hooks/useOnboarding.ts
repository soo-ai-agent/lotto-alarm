import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { ONBOARDING_STEPS, OnboardingStep } from '../enums/onboarding';
import {
  ONBOARDING_BODY, ONBOARDING_TITLE, OnboardingMessages, OnboardingStepMessages
} from '../enums/onboardingMessages';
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
  dots: { step: OnboardingStep; isActive: boolean }[];
  onNext: () => void;
  onSkip: () => void;
}

export function useOnboarding(): OnboardingView {
  const navigation: StackNavigation = useNavigation();
  const [stepIndex, setStepIndex] = useState(0);

  const finish = async (): Promise<void> => {
    await completeOnboarding();
    navigation.replace(Route.HOME);
  };

  const step: OnboardingStep = ONBOARDING_STEPS[stepIndex];
  const isLastStep: boolean = stepIndex === ONBOARDING_STEPS.length - 1;

  let ctaLabel: OnboardingMessages;
  if (isLastStep) {
    ctaLabel = OnboardingMessages.START;
  } else {
    ctaLabel = OnboardingMessages.NEXT;
  }

  return {
    step,
    stepLabel: fillMessage(OnboardingStepMessages.PROGRESS, {
      current: stepIndex + 1, total: ONBOARDING_STEPS.length,
    }),
    title: ONBOARDING_TITLE[step],
    body: ONBOARDING_BODY[step],
    ctaLabel,
    skipLabel: OnboardingMessages.SKIP,
    dots: ONBOARDING_STEPS.map((dotStep) => ({ step: dotStep, isActive: dotStep === step })),
    onNext: () => {
      if (isLastStep) {
        void finish();
      } else {
        setStepIndex(stepIndex + 1);
      }
    },
    onSkip: () => void finish(),
  };
}
