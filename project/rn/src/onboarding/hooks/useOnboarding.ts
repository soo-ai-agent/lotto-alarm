import { useState, type RefObject } from 'react';
import type { ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ONBOARDING_STEPS, OnboardingStep } from '../enums/onboarding';
import {
  ONBOARDING_BODY, ONBOARDING_TITLE, OnboardingMessages, OnboardingStepMessages
} from '../enums/onboardingMessages';
import { completeOnboarding } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import { fillMessage } from '../../common/lib/fillMessage';
import { usePager, type PagerView } from '../../common/hooks/usePager';

export interface OnboardingPage {
  step: OnboardingStep;
  stepLabel: string;
  title: string;
  body: string;
}

// 단계·문구가 전부 상수라 페이지 목록도 렌더와 무관한 상수다
const ONBOARDING_PAGES: OnboardingPage[] = [];
for (const [index, pageStep] of ONBOARDING_STEPS.entries()) {
  ONBOARDING_PAGES.push({
    step: pageStep,
    stepLabel: fillMessage(OnboardingStepMessages.PROGRESS, { current: index + 1, total: ONBOARDING_STEPS.length }),
    title: ONBOARDING_TITLE[pageStep],
    body: ONBOARDING_BODY[pageStep],
  });
}

export interface OnboardingView {
  /** 단계마다 한 칸 — 가로로 밀어 넘기거나 '다음' 으로 넘긴다 */
  pages: OnboardingPage[];
  pagerRef: RefObject<ScrollView | null>;
  pager: PagerView;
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

  const { pagerRef, pager } = usePager(stepIndex, setStepIndex);
  const isLastStep: boolean = stepIndex === ONBOARDING_STEPS.length - 1;

  let ctaLabel: OnboardingMessages;
  if (isLastStep) {
    ctaLabel = OnboardingMessages.START;
  } else {
    ctaLabel = OnboardingMessages.NEXT;
  }

  return {
    pages: ONBOARDING_PAGES,
    pagerRef,
    pager,
    ctaLabel,
    skipLabel: OnboardingMessages.SKIP,
    dots: ONBOARDING_STEPS.map((dotStep, index) => ({ step: dotStep, isActive: index === stepIndex })),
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
