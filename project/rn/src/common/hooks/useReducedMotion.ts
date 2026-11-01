import { useEffect, useState } from 'react';
import { AccessibilityInfo, type EmitterSubscription } from 'react-native';

export function useReducedMotion(): boolean {
  const [isReduceMotionEnabled, setIsReduceMotionEnabled] = useState<boolean>(false);

  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setIsReduceMotionEnabled);
    const subscription: EmitterSubscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setIsReduceMotionEnabled);
    return () => subscription.remove();
  }, []);

  return isReduceMotionEnabled;
}
