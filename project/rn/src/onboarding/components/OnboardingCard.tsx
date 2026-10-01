import React from 'react';
import { Image, Text, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { ONBOARDING_SHOT } from '../enums/onboardingImages';
import { LOCAL_ONLY_POINTS } from '../enums/onboardingMessages';
import { OnboardingStep } from '../enums/onboarding';
import { onboardingCardStyles } from './OnboardingCard.styles';

export function OnboardingCard({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = useStyles(onboardingCardStyles);
  const shot = ONBOARDING_SHOT[step];

  if (shot === null) {
    return (
      <View style={[styles.card, styles.pointList]}>
        {LOCAL_ONLY_POINTS.map((point) => (
          <View key={point} style={styles.pointRow}>
            <View style={styles.pointDot} />
            <Text style={styles.pointText}>{point}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.shotFrame(shot.aspectRatio)}>
      <Image source={shot.source} style={styles.shot} resizeMode="contain" />
    </View>
  );
}
