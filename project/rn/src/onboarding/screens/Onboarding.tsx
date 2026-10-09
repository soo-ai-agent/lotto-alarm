import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboarding } from '../hooks/useOnboarding';
import type { OnboardingView } from '../hooks/useOnboarding';
import { OnboardingCard } from '../components/OnboardingCard';
import { onboardingStyles } from './Onboarding.styles';
import { useStyles } from '../../common/design/useStyles';

export default function OnboardingScreen(): React.ReactElement {
  const view: OnboardingView = useOnboarding();
  const styles = useStyles(onboardingStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={view.onSkip}>
          <AppText style={styles.skip}>{view.skipLabel}</AppText>
        </Pressable>
      </View>

      <View style={styles.content}>
        <AppText style={styles.stepLabel}>{view.stepLabel}</AppText>
        <AppText style={styles.title}>{view.title}</AppText>
        <AppText style={styles.body}>{view.body}</AppText>
        <OnboardingCard step={view.step} />
      </View>

      <View style={styles.dotRow}>
        {view.dots.map((dot) => (
          <View key={dot.step} style={styles.dot(dot.isActive)} />
        ))}
      </View>

      <Pressable onPress={view.onNext} style={styles.ctaWrap}>
        <View style={styles.cta}>
          <AppText style={styles.ctaLabel}>{view.ctaLabel}</AppText>
        </View>
      </Pressable>
    </SafeAreaView>
  );
}
