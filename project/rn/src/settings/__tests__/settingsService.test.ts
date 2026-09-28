import { loadAppearance, saveColorMode, saveTextSize } from '../services/settingsService';
import { writeSetting } from '../api/settingsStorage';
import { ColorMode, TextSize } from '../../common/enums/appearance';
import { SettingKey } from '../../common/enums/storage';

/**
 * jest 는 expo-sqlite 대신 stubs/sqlite.js(진짜 SQLite)를 쓴다.
 * 한 파일 안에서 DB 를 공유하므로 테스트 순서가 곧 저장 이력이다.
 */
describe('loadAppearance', () => {
  it('저장한 적 없으면 기기 설정을 따르고 글자는 크게', async () => {
    expect(await loadAppearance()).toEqual({ colorMode: ColorMode.SYSTEM, textSize: TextSize.LARGE });
  });

  it('저장한 값을 되읽는다', async () => {
    await saveColorMode(ColorMode.DARK);
    await saveTextSize(TextSize.SMALL);
    expect(await loadAppearance()).toEqual({ colorMode: ColorMode.DARK, textSize: TextSize.SMALL });
  });

  it('모르는 값이 저장돼 있으면 기본값으로 읽는다', async () => {
    await writeSetting(SettingKey.COLOR_MODE, 'SEPIA');
    await writeSetting(SettingKey.TEXT_SIZE, 'HUGE');
    expect(await loadAppearance()).toEqual({ colorMode: ColorMode.SYSTEM, textSize: TextSize.LARGE });
  });
});
