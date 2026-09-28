import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboarding } from '../hooks/useOnboarding';
import { OnboardingCard } from '../components/OnboardingCard';
import { onboardingStyles } from './Onboarding.styles';
import { useStyles } from '../../common/design/useStyles';

export default function OnboardingScreen(): React.ReactElement {
  const view = useOnboarding();
  const styles = useStyles(onboardingStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={view.onSkip}>
          <Text style={styles.skip}>{view.skipLabel}</Text>
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.stepLabel}>{view.stepLabel}</Text>
        <Text style={styles.title}>{view.title}</Text>
        <Text style={styles.body}>{view.body}</Text>
        <OnboardingCard step={view.step} />
      </View>

      <View style={styles.dotRow}>
        {view.dots.map((dot, index) => (
          <View key={`${view.step}-${index}`} style={styles.dot(dot.isActive)} />
        ))}
      </View>

      <Pressable onPress={view.onNext} style={styles.ctaWrap}>
        <View style={styles.cta}>
          <Text style={styles.ctaLabel}>{view.ctaLabel}</Text>
        </View>
      </Pressable>
    </SafeAreaView>
  );
}
