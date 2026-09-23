import { readOnboardingDone, writeOnboardingDone } from '../api/onboardingStorage';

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
