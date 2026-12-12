import React from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import { useStyles } from '../../common/design/useStyles';
import { ONBOARDING_SHOT } from '../enums/onboardingImages';
import { onboardingShotStyles } from './OnboardingShot.styles';
import type { OnboardingStep } from '../enums/onboarding';

/** 소개 그림 — 옅은 회색 면 안에 실제 화면의 윗부분을 줄여 담는다. 아래쪽은 면에 잘린다 */
export function OnboardingShot({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = useStyles(onboardingShotStyles);

  return (
    <View style={styles.well} accessible={false}>
      <Image source={ONBOARDING_SHOT[step]} style={styles.shot} contentFit="cover" contentPosition="top" />
    </View>
  );
}
