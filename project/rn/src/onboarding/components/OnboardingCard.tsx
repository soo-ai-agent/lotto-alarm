import React from 'react';
import { Text, View } from 'react-native';
import { BallRow } from '../../common/components/Ball';
import { useTheme } from '../../common/design/useTheme';
import { LOCAL_ONLY_POINTS, OnboardingMessages } from '../enums/onboardingMessages';
import { OnboardingStep } from '../enums/onboarding';
import { onboardingStyles } from '../screens/Onboarding.styles';

/** 온보딩 설명용 예시. 실제 티켓이 아니라 화면을 보여주기 위한 고정 값이다 */
const SAMPLE_NUMBERS = [12, 18, 21, 40, 42, 44];

/** 온보딩 카드. 단계에 따라 티켓 예시 또는 저장 정책을 보여준다 */
export function OnboardingCard({ step }: { step: OnboardingStep }): React.ReactElement {
  const styles = onboardingStyles(useTheme());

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
