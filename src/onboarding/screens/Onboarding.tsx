import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { Button } from '../../common/components/Button';
import { ButtonKind } from '../../common/enums/button';
import { useOnboarding, type OnboardingView } from '../hooks/useOnboarding';
import { OnboardingShot } from '../components/OnboardingShot';
import { OnboardingMessages } from '../enums/onboardingMessages';
import { onboardingStyles } from './Onboarding.styles';
import { useStyles } from '../../common/design/useStyles';

export default function OnboardingScreen(): React.ReactElement {
  // ref 는 그리는 값과 따로 꺼낸다 — 한 객체에 섞여 있으면 React 린트가 그리는 중 ref 를 읽는 것으로 본다
  const { pagerRef, ...view }: OnboardingView = useOnboarding();
  const styles = useStyles(onboardingStyles);

  const pages: React.ReactElement[] = [];
  for (const page of view.pages) {
    pages.push(
      <View key={page.step} style={styles.page(view.pager.pageWidth)}>
        <OnboardingShot step={page.step} />
        <View style={styles.texts}>
          <AppText style={styles.title}>{page.title}</AppText>
          <AppText style={styles.body}>{page.body}</AppText>
        </View>
      </View>,
    );
  }
  const dots: React.ReactElement[] = [];
  for (const dot of view.dots) {
    dots.push(<View key={dot.step} style={styles.dot(dot.isActive)} />);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        {view.canSkip && (
          <Pressable onPress={view.onSkip} accessibilityRole="button" style={styles.skipButton}>
            <AppText style={styles.skipLabel}>{OnboardingMessages.SKIP}</AppText>
          </Pressable>
        )}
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
        {pages}
      </ScrollView>

      <View style={styles.dots} accessible={false}>{dots}</View>
      <View style={styles.cta}>
        <Button label={view.ctaLabel} kind={ButtonKind.PRIMARY} onPress={view.onNext} />
      </View>
    </SafeAreaView>
  );
}
