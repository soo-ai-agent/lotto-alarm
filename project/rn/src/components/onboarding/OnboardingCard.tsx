import React from 'react';
import { Text, View } from 'react-native';
import { BallRow } from '../ball/Ball';
import { useTheme } from '../../design/useTheme';
import { LOCAL_ONLY_POINTS } from '../../enums/onboardingMessages';
import { OnboardingStep } from '../../enums/onboarding';
import { onboardingStyles } from './Onboarding.styles';

const SAMPLE_NUMBERS = [8, 13, 21, 27, 36, 44];
const SAMPLE_CAPTION = '1156회 · 8월 1일 추첨';
const SAMPLE_RESULT = '5등 5,000원';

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
          <Text style={styles.cardCaption}>{SAMPLE_CAPTION}</Text>
          <Text style={styles.cardResult}>{SAMPLE_RESULT}</Text>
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
