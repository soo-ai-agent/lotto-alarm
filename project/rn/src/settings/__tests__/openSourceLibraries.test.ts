import { OPEN_SOURCE_LIBRARIES } from '../lib/openSourceLibraries';

const packageJson: { dependencies: Record<string, string> } = require('../../../package.json');
type PackageLock = { packages: Record<string, { license: string }> };
const packageLock: PackageLock = require('../../../package-lock.json');
/** 린트 설정이라 앱에 실리지 않는다 */
const NOT_SHIPPED = ['eslint-config-expo'];

describe('OPEN_SOURCE_LIBRARIES', () => {
  it('앱에 실리는 의존성을 빠짐없이 싣는다', () => {
    const dependencies = Object.keys(packageJson.dependencies);
    const shipped = dependencies.filter((name) => !NOT_SHIPPED.includes(name));
    expect(OPEN_SOURCE_LIBRARIES.map((library) => library.name).sort()).toEqual(shipped.sort());
  });

  it('라이선스가 설치된 패키지의 라이선스와 같다', () => {
    for (const library of OPEN_SOURCE_LIBRARIES) {
      const installed = packageLock.packages[`node_modules/${library.name}`];
      expect(`${library.name} ${library.license}`).toBe(`${library.name} ${installed.license}`);
    }
  });
});
