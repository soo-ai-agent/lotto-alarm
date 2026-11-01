import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useOnboarding } from '../hooks/useOnboarding';
import type { OnboardingView } from '../hooks/useOnboarding';
import { OnboardingCard } from '../components/OnboardingCard';
import { onboardingStyles } from './Onboarding.styles';
import { useStyles } from '../../common/design/useStyles';

export default function OnboardingScreen(): React.ReactElement {
  // ref 는 그리는 값과 따로 꺼낸다 — 한 객체에 섞여 있으면 React 린트가 그리는 중 ref 를 읽는 것으로 본다
  const { pagerRef, ...view }: OnboardingView = useOnboarding();
  const styles = useStyles(onboardingStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Pressable onPress={view.onSkip}>
          <AppText style={styles.skip}>{view.skipLabel}</AppText>
        </Pressable>
      </View>

      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentOffset={view.pager.initialOffset}
        onMomentumScrollEnd={view.pager.onMomentumScrollEnd}
        style={styles.pager}
      >
        {view.pages.map((page) => (
          <ScrollView key={page.step} style={styles.pageViewport(view.pager.pageWidth)}
            contentContainerStyle={styles.page} showsVerticalScrollIndicator={false}>
            <AppText style={styles.stepLabel}>{page.stepLabel}</AppText>
            <AppText style={styles.title}>{page.title}</AppText>
            <AppText style={styles.body}>{page.body}</AppText>
            <OnboardingCard step={page.step} />
          </ScrollView>
        ))}
      </ScrollView>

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
