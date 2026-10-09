/**
 * 앱에 실리는 오픈소스 패키지의 라이선스 전문을 모아 assets/licenses.json 을 만든다.
 *
 *   npm run licenses
 *
 * 무엇이 앱에 실리는지는 package.json 이 아니라 실제 번들이 정한다 — Android·iOS 번들의 소스맵에
 * 등장하는 패키지 전부를 싣는다. 의존성을 추가·삭제·업데이트했으면 이 스크립트를 다시 돌린다.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const OUT_FILE = path.join(ROOT, 'assets/licenses.json');
const LICENSE_FILE = /^(licen[cs]e|copying)(\.(md|txt))?$/i;
/** 직접 의존성 중 앱에 실리지 않는 것 — 린트 설정, 웹 전용 */
const NOT_SHIPPED = ['eslint-config-expo', 'react-dom'];

function exportSourceMaps() {
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'licenses-'));
  execSync(`npx expo export --platform android --platform ios --source-maps --output-dir ${outDir}`, {
    cwd: ROOT,
    stdio: 'inherit',
  });
  const mapFiles = [];
  for (const file of fs.readdirSync(outDir, { recursive: true })) {
    if (file.endsWith('.map')) {
      mapFiles.push(path.join(outDir, file));
    }
  }
  return mapFiles;
}

/** "…/node_modules/@scope/name/lib/x.js" → "@scope/name". 중첩 node_modules 는 가장 안쪽을 쓴다 */
function packageNameOf(source) {
  const parts = source.split('/node_modules/');
  if (parts.length === 1) {
    return null;
  }
  const segments = parts[parts.length - 1].split('/');
  return segments[0].startsWith('@') ? `${segments[0]}/${segments[1]}` : segments[0];
}

/** 소스맵의 경로는 프로젝트 루트 기준("/node_modules/…")이다 */
function packageDirOf(source, name) {
  const index = source.lastIndexOf(`/node_modules/${name}/`);
  return path.join(ROOT, source.slice(0, index), 'node_modules', name);
}

function collectPackageDirs(mapFiles) {
  const dirs = new Map();
  for (const mapFile of mapFiles) {
    const { sources } = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
    for (const source of sources) {
      const name = packageNameOf(source);
      if (name !== null && !dirs.has(name)) {
        dirs.set(name, packageDirOf(source, name));
      }
    }
  }
  return dirs;
}

/** react-native 저장소의 하위 패키지(@react-native/*)는 LICENSE 를 따로 싣지 않는다 — 저장소 루트의 것이 적용된다 */
function licenseDirOf(name, dir) {
  if (name.startsWith('@react-native/')) {
    return path.join(ROOT, 'node_modules/react-native');
  }
  return dir;
}

function readLicense(name, dir) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
  const licenseDir = licenseDirOf(name, dir);
  const licenseFile = fs.readdirSync(licenseDir).find((file) => LICENSE_FILE.test(file));
  if (licenseFile === undefined) {
    return null;
  }
  const texts = [fs.readFileSync(path.join(licenseDir, licenseFile), 'utf8').trim()];
  // 서체 패키지는 감싼 코드(MIT)와 서체 파일(OFL)의 라이선스를 따로 싣는다
  const fontLicense = path.join(licenseDir, 'LICENSE_FONT');
  if (fs.existsSync(fontLicense)) {
    texts.push(fs.readFileSync(fontLicense, 'utf8').trim());
  }
  return {
    name,
    version: manifest.version,
    license: manifest.license,
    text: texts.join('\n\n'),
  };
}

/**
 * JS 를 import 하지 않아도 네이티브 코드가 자동 연결되어 실리는 의존성(react-native-gesture-handler 등)이 있어
 * 직접 의존성도 함께 싣는다
 */
function addDirectDependencies(dirs) {
  const { dependencies } = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  for (const name of Object.keys(dependencies)) {
    if (!NOT_SHIPPED.includes(name) && !dirs.has(name)) {
      dirs.set(name, path.join(ROOT, 'node_modules', name));
    }
  }
}

const packageDirs = collectPackageDirs(exportSourceMaps());
addDirectDependencies(packageDirs);
const licenses = [];
const missing = [];
for (const [name, dir] of packageDirs) {
  const license = readLicense(name, dir);
  if (license === null) {
    missing.push(`${name} ${dir}`);
  } else {
    licenses.push(license);
  }
}
if (missing.length > 0) {
  throw new Error(`LICENSE 파일이 없는 패키지:\n${missing.join('\n')}`);
}
licenses.sort((left, right) => left.name.localeCompare(right.name));
fs.writeFileSync(OUT_FILE, `${JSON.stringify(licenses, null, 2)}\n`);
console.log(`${licenses.length}개 패키지 → ${path.relative(ROOT, OUT_FILE)}`);
