import { OPEN_SOURCE_LICENSES } from '../lib/openSourceLicenses';
import type { OpenSourceLicense } from '../lib/openSourceLicenses';

const packageJson: { dependencies: Record<string, string> } = require('../../../package.json');
type PackageLock = { packages: Record<string, { version: string }> };
const packageLock: PackageLock = require('../../../package-lock.json');
/** scripts/make-licenses.js 의 NOT_SHIPPED 와 같다 */
const NOT_SHIPPED: string[] = ['eslint-config-expo', 'react-dom'];

describe('OPEN_SOURCE_LICENSES', () => {
  it('앱에 실리는 직접 의존성을 빠짐없이 싣는다', () => {
    const names: string[] = OPEN_SOURCE_LICENSES.map((library) => library.name);
    for (const name of Object.keys(packageJson.dependencies)) {
      if (!NOT_SHIPPED.includes(name)) {
        expect(names).toContain(name);
      }
    }
  });

  it('설치된 버전과 같다 — 다르면 scripts/make-licenses.js 를 다시 돌린다', () => {
    for (const name of Object.keys(packageJson.dependencies)) {
      const library: OpenSourceLicense | undefined = OPEN_SOURCE_LICENSES.find((candidate) => candidate.name === name);
      if (library !== undefined) {
        const installedVersion: string = packageLock.packages[`node_modules/${name}`].version;
        expect(`${name} ${library.version}`).toBe(`${name} ${installedVersion}`);
      }
    }
  });

  it('모든 항목에 라이선스 전문이 있다', () => {
    for (const library of OPEN_SOURCE_LICENSES) {
      expect(library.text.length).toBeGreaterThan(100);
    }
  });
});
