import React from 'react';
import { Image } from 'expo-image';
import { View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { ONBOARDING_SHOT } from '../enums/onboardingImages';
import type { OnboardingShot } from '../enums/onboardingImages';
import type { OnboardingStep } from '../enums/onboarding';
import { onboardingCardStyles } from './OnboardingCard.styles';

export function OnboardingCard({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = useStyles(onboardingCardStyles);

  const shot: OnboardingShot = ONBOARDING_SHOT[step];
  return (
    <View style={styles.shotMat}>
      <View style={styles.shotFrame(shot.aspectRatio)}>
        <Image source={shot.source} style={styles.shot} contentFit="contain" />
      </View>
    </View>
  );
}
