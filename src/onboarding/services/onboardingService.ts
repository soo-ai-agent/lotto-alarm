import { readOnboardingDone, writeOnboardingDone } from '../storage/onboardingStorage';

export async function isOnboardingRequired(): Promise<boolean> {
  try {
    return !(await readOnboardingDone());
  } catch {
    return false;
  }
}

export async function completeOnboarding(): Promise<void> {
  try {
    await writeOnboardingDone();
  } catch {
  }
}
