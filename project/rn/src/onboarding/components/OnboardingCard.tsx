import React from 'react';
import { Image, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ONBOARDING_SHOT } from '../enums/onboardingImages';
import type { OnboardingShot } from '../enums/onboardingImages';
import { LOCAL_ONLY_POINTS } from '../enums/onboardingMessages';
import { OnboardingStep } from '../enums/onboarding';
import { onboardingCardStyles } from './OnboardingCard.styles';

export function OnboardingCard({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = useStyles(onboardingCardStyles);

  if (step === OnboardingStep.LOCAL_ONLY) {
    return (
      <View style={styles.pointCard}>
        {LOCAL_ONLY_POINTS.map((point) => (
          <View key={point} style={styles.pointRow}>
            <View style={styles.pointDot} />
            <AppText style={styles.pointText}>{point}</AppText>
          </View>
        ))}
      </View>
    );
  }

  const shot: OnboardingShot = ONBOARDING_SHOT[step];
  return (
    <View style={styles.shotFrame(shot.aspectRatio)}>
      <Image source={shot.source} style={styles.shot} resizeMode="contain" />
    </View>
  );
}
