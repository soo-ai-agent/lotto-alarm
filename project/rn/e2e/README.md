# E2E — 화면 흐름 검증과 캡처

실기기·시뮬레이터 없이 **실제 화면·훅·서비스·도메인 규칙을 그대로** 돌려 흐름을 확인하고
모든 화면을 375×812 로 캡처한다. `react-native-web` 으로 번들을 만들고 Playwright(Chromium)로 조작한다.

```bash
npm run e2e          # 번들 빌드 → 서빙 → 시나리오 실행 → e2e/shots/ 에 캡처
npm run e2e:build    # 번들만 다시 만들기
node e2e/capture.js  # 이미 빌드된 번들로 실행
```

Chromium 경로는 `E2E_CHROMIUM` 으로 바꿀 수 있다 (기본 `/opt/pw-browsers/chromium`).

## 무엇이 진짜고 무엇이 대역인가

진짜로 도는 것 — 화면·훅·서비스·도메인 규칙(`judgeGame`·회차 주기·QR 파싱·중복 판정),
그리고 **내장 DB**. `expo-sqlite` 는 apple·android 전용이라 웹에서는 대역을 쓰지만,
그 대역은 흉내가 아니라 **진짜 SQLite(sql.js)** 다 — 앱의 스키마·SQL·트랜잭션이 그대로 실행된다.
DB 는 매 쓰기마다 localStorage 에 직렬화되므로 **저장·삭제·재시작 유지가 실제로 검증된다.**

대역은 `metro.config.js` 가 `EXPO_E2E=1` 일 때만 끼운다.
`stubs/` 의 둘(AdMob·SQLite)은 다른 실행에서도 함께 쓴다 — AdMob 대역은 Expo Go(`EXPO_GO=1`),
SQLite 대역은 jest(`moduleNameMapper`).

| 대역 | 이유 | 실제 경로는 어떻게 검증하나 |
|---|---|---|
| `expo-camera` | 브라우저에 카메라·용지가 없다 | 두 경로: ① 기본은 `window.__scanQr(문자열)` 주입 ② "카메라로 실제 QR 인식" 시나리오는 **진짜 QR 이미지를 카메라에 물려 광학 인식**한다 (아래) |
| `expo-haptics` | 웹에 햅틱이 없다 | 호출 시점을 기록해 "당첨 확인 순간 1회" 를 확인 |
| `react-native-google-mobile-ads` | 웹 미지원 | 지면 자리만 그린다 |
| `expo-sqlite` | apple·android 전용 | **대역이 진짜 SQLite 다.** 스키마는 앱이 만든 것을 그대로 쓰고, 시나리오는 그 위에 `INSERT` 로 심는다 (`seedSql`) |

회차 조회는 Playwright 가 가로채 동행복권 응답 형식(`drwNo`·`bnusNo`…)으로 돌려준다.
`offlineRounds: 'all'` 이면 연결 실패를 만들어 인라인 재시도·연결 불가 화면을 검증한다.
1235·1236 은 실제 추첨 결과, 1237 은 아직 추첨 전이라 테스트용으로 만든 값이다.

앱에는 회차 데이터를 심어 두지 않는다. 그래서 조회를 막는 시나리오는 "전에 조회해 둔 회차가
기기에 남아 있는 상태"를 `draws: [1236]` 으로 만들어 준다 — 아무것도 없이 전부 실패하면
연결 불가 화면으로 가는 것이 맞는 동작이다.

## 실제 QR 광학 인식

`e2e/fixtures/makeQrVideo.js` 가 실제 용지 형식 문자열로 QR PNG 를 만들고, 그것을 카메라
해상도 화면 가운데 놓은 y4m 영상으로 바꾼다(y4m 은 헤더+평면이라 직접 쓴다 — 변환 도구 불필요).
Chromium 을 `--use-file-for-fake-video-capture` 로 띄우면 그 영상이 카메라가 되고,
카메라 대역은 `getUserMedia` 스트림을 캔버스에 그려 `jsQR` 로 디코딩해 화면에 올린다.
즉 **문자열 주입 없이 화면에 비친 QR 을 읽는 경로**가 실제로 돈다.

## 시나리오 (18)

첫 실행 온보딩 · 홈 빈 상태(조회 차단/다크) · QR 스캔→확인 시트→저장→재시작 유지 · 카메라로 실제 QR 인식 ·
중복 티켓 · 번호 직접 입력 · 티켓 상세와 삭제 · 등수별 축하 연출(1·2·3·5등, 1등 다크) ·
낙첨(연출·햅틱 없음 확인) · 판정 결과 상세·이전 회차(다크 포함) · 조회 실패(인라인) · 연결 불가 화면.

각 시나리오는 화면 문구를 확인한 뒤에만 캡처한다. 확인이 실패하면 `FAIL-*.png` 를 남기고 종료 코드 1.

## 주의

- **가짜 시계는 `clock.install`** 로 건다. `setFixedTime` 은 `Date.now` 를 멈춰
  RN `Animated`(프레임 계산에 `Date.now` 사용)까지 멈춰 버린다 — 오버레이가 투명한 채로 찍힌다.
  캡처 전 `clock.runFor` 로 시계를 흘려 연출을 끝까지 진행시킨다.
- 지나온 화면도 DOM 에 남으므로 선택자는 `visible=true` 로 좁힌다.
- 폰트(Pretendard·Do Hyeon)는 번들에 없어 시스템 폰트로 대체된다. 자간·굵기는 실기기와 다를 수 있다.
- 이 하네스는 화면 흐름과 배치를 보는 용도다. 실제 용지 QR 인식·광고 노출·햅틱 세기는
  실기기(`npx expo prebuild` 후 빌드)에서 확인해야 한다.

## 설치 메모

`npm install` 은 `expo-constants` peer 충돌로 실패한다 — `npm install --legacy-peer-deps` 로 설치한다.
그 경우 `ajv` 가 6.x 로 hoisting 되어 `expo export` 가 `ajv/dist/compile/codegen` 을 못 찾는데,
`package.json` 의 `overrides.ajv` 가 8.x 로 고정해 막아 둔다 — 따로 할 일은 없다.

Chromium 은 Playwright 가 받아 둔 것을 쓴다. 없으면 `npx playwright install chromium` 을 한 번 돌리거나
`E2E_CHROMIUM` 으로 실행 파일 경로를 직접 준다.
