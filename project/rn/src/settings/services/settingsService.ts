import { readSetting, writeSetting } from '../api/settingsStorage';
import { ColorMode, TextSize } from '../../common/enums/appearance';
import { DEFAULT_TEXT_SIZE } from '../../common/design/tokens';
import { SettingKey } from '../../common/enums/storage';

export interface SavedAppearance {
  colorMode: ColorMode;
  textSize: TextSize;
}

export async function loadAppearance(): Promise<SavedAppearance> {
  const [colorMode, textSize] = await Promise.all([
    readSetting(SettingKey.COLOR_MODE),
    readSetting(SettingKey.TEXT_SIZE),
  ]);
  return { colorMode: toColorMode(colorMode), textSize: toTextSize(textSize) };
}

export function saveColorMode(mode: ColorMode): Promise<void> {
  return writeSetting(SettingKey.COLOR_MODE, mode);
}

export function saveTextSize(size: TextSize): Promise<void> {
  return writeSetting(SettingKey.TEXT_SIZE, size);
}

function toColorMode(saved: string | null): ColorMode {
  for (const mode of Object.values(ColorMode)) {
    if (mode === saved) {
      return mode;
    }
  }
  return ColorMode.SYSTEM;
}

function toTextSize(saved: string | null): TextSize {
  for (const size of Object.values(TextSize)) {
    if (size === saved) {
      return size;
    }
  }
  return DEFAULT_TEXT_SIZE;
}
