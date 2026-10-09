import { readSetting, writeSetting } from '../../common/storage/settingsStorage';
import { SettingKey } from '../../common/enums/storage';

const DONE: string = 'true';

export async function readOnboardingDone(): Promise<boolean> {
  return (await readSetting(SettingKey.ONBOARDING_DONE)) === DONE;
}

export function writeOnboardingDone(): Promise<void> {
  return writeSetting(SettingKey.ONBOARDING_DONE, DONE);
}
