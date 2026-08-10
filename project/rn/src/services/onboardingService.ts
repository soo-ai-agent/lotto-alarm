import { readOnboardingDone, writeOnboardingDone } from '../api/onboardingStorage';

/** 첫 실행 판정. 실패해도 앱을 막지 않고 온보딩을 건너뛴다 */
export async function isOnboardingRequired(): Promise<boolean> {
  try {
    return !(await readOnboardingDone());
  } catch {
    // AsyncStorage 접근 실패 시 온보딩을 반복 노출하지 않는다
    return false;
  }
}

export async function completeOnboarding(): Promise<void> {
  try {
    await writeOnboardingDone();
  } catch {
    // 저장 실패는 다음 실행에서 다시 안내되는 것 외에 영향이 없다
  }
}
