import React from 'react';
import { Text, View } from 'react-native';
import { BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { LOCAL_ONLY_POINTS, OnboardingMessages } from '../enums/onboardingMessages';
import { OnboardingStep } from '../enums/onboarding';
import { onboardingStyles } from '../screens/Onboarding.styles';

const SAMPLE_NUMBERS = [12, 18, 21, 40, 42, 44];

export function OnboardingCard({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = useStyles(onboardingStyles);

  if (step === OnboardingStep.AUTO_CHECK) {
    return (
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>
            A<Text style={styles.cardMode}> 자동</Text>
          </Text>
          <BallRow numbers={SAMPLE_NUMBERS} />
        </View>
        <View style={styles.cardCaptionRow}>
          <Text style={styles.cardCaption}>{OnboardingMessages.SAMPLE_CAPTION}</Text>
          <Text style={styles.cardResult}>{OnboardingMessages.SAMPLE_RESULT}</Text>
        </View>
      </View>
    );
  }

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
