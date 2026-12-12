# 행운의 로또 알리미 (React Native)

로또 용지 QR을 스캔해 두면 앱을 열 때 자동으로 당첨 여부를 확인해주는 개인용 기록 앱.
서버·로그인·계정 없음. 데이터는 기기에만 저장.

## 시작
```bash
npm install --legacy-peer-deps   # expo-constants peer 충돌 때문에 플래그가 필요하다
npm start                        # Expo 개발 서버 → QR 을 Expo Go 로 찍는다
npm run ios                      # iOS 시뮬레이터에서 Expo Go 로 열기
npm run android                  # 안드로이드 에뮬레이터/기기에서 Expo Go 로 열기
npm run web                      # 브라우저에서 열기 (react-native-web)

npm test
npm run typecheck
npm run e2e      # 화면 흐름 검증 + 전체 화면 캡처 (e2e/shots/)
```

### Expo Go 로 도는 것 / 안 도는 것
`npm start` 계열은 `EXPO_GO=1` 을 붙여 **AdMob 만 대역**으로 바꾼다 (`stubs/googleMobileAds.js`).
Expo Go 에는 광고 SDK 가 없어서 그대로 두면 앱이 뜨자마자 죽는다. 광고 지면은 자리만 그린다.
카메라·QR 인식·저장·햅틱·화면 전환은 전부 진짜로 돈다.

이 프로젝트는 **Expo SDK 52** 다. Expo Go 는 최신 SDK 만 지원하므로 앱스토어의 Expo Go 로는 못 연다.
- iOS 시뮬레이터: `npm run ios` 가 SDK 52 용 Expo Go 를 알아서 받아 설치한다
- 안드로이드: [expo.dev/go](https://expo.dev/go) 에서 SDK 52 APK 를 받아 설치한다
- 실제 iOS 기기 / 광고까지 확인: 아래 네이티브 빌드를 쓴다

### 네이티브 빌드 (광고·실제 용지 QR 확인용)
```bash
npm run prebuild        # expo prebuild --clean — ios/·android/ 생성
npm run ios:native      # expo run:ios   (Xcode 필요)
npm run android:native  # expo run:android (Android SDK + JDK 17↑ 필요)
npm run start:dev-client  # 이미 설치된 개발 빌드에 붙는 개발 서버
```
이 경로에는 대역이 하나도 끼지 않는다 — AdMob 실물이 들어간다.
`ios/`·`android/` 는 커밋하지 않는다. `app.json` 이 원본이고 prebuild 가 언제든 다시 만든다.

시뮬레이터가 없다면 한 번만 준비한다:
```bash
xcodebuild -downloadPlatform iOS       # iOS 런타임 (기기는 Xcode 가 함께 만든다)
sdkmanager "system-images;android-35;google_apis;arm64-v8a"
avdmanager create avd -n lotto-pixel -k "system-images;android-35;google_apis;arm64-v8a" -d pixel_7
```

### 저장
서버도 계정도 없다. 기록은 전부 기기 안 **SQLite** (`lotto-log.db`) 에 있다.

| 테이블 | 담는 것 |
|---|---|
| `tickets` | 티켓 한 장 (회차·등록 시각·등록 경로) |
| `games` | 티켓 안의 게임. 티켓을 지우면 `ON DELETE CASCADE` 로 함께 지워진다 |
| `draws` | 조회해 둔 회차 당첨번호. 한 번 받아 두면 오프라인에서도 판정한다 |
| `settings` | 온보딩 완료·다크 모드·글자 크기 같은 단일 값 |

스키마는 `src/common/storage/database.ts` 한 곳에만 있다. 회차 데이터를 앱에 심어 두지 않으므로
설치 직후에는 조회가 되어야 판정할 수 있다.

## 문서
- `CLAUDE.md` — 코드 규칙 (레이어, 화면 무상태, 결과 enum vs ServiceError, 메시지 enum, notify 단일 창구)
- `docs/HANDOFF.md` — 화면별 작업 지시와 현재 구현 상태
- `docs/DESIGN_TO_RN.md` — 디자인 → RN 전환 규칙, 광고 슬롯·API·빌드 체크리스트
- `docs/TICKET_QR.md` — 용지 QR 에 실제로 담긴 정보와 파싱 규칙
- `docs/QA_CHECKLIST.md` — 시뮬레이터에서 손으로 확인하는 목록과 마지막 실행 결과
- `e2e/README.md` — E2E 하네스(무엇이 진짜고 무엇이 대역인지, 실행 방법)

디자인 원본은 프로젝트 루트의 `로또 기록 프로토타입.dc.html` 이다.

## 구조

도메인이 최상위, 계층(screens·components·hooks·services·api·lib·enums·types)은 그 아래다.
```
App.tsx           앱 시작점 — 스플래시 유지·폰트, Providers 로 Router 를 감싼다
src/app/          Providers.tsx(전역 프로바이더) · Router.tsx(Stack 선언 + 딥링크 매핑) · lib/prepareApp.ts(시작 1회 준비)
src/ticket/       용지 핵심 — 저장·ticketService·QR 파싱, 용지 카드·탭·삭제 (scan·manual·home 이 소비)
src/scan/         QR 스캔 화면 — 카메라·확인 시트·중복 안내
src/manual/       번호 직접 입력 화면 — 번호판·게임 탭·회차 고르기
src/draw/         회차 조회·당첨 판정 — 연결불가 화면, drawService, 동행복권 조회, 축하 연출
src/alert/        추첨 결과 알림 — 권한·주간 예약·정각 알람, 알림 카드
src/round/        회차 선택 시트 — 월별 회차 목록·내가 구매한 회차 필터
src/home/         홈 화면 조립 — useHome, 홈 조각 컴포넌트 (ticket·draw·round·alert 를 소비)
src/onboarding/   진입 판정·온보딩 — Bootstrap·Onboarding 화면
src/settings/     설정 화면 — 알림 켜기/끄기·다크 모드·글자 크기, 앱 전체 모양(ViewSettingsProvider)
src/common/       여러 도메인이 쓰는 것 — 로또 규칙·회차 주기·HTTP·notify·
                  ServiceError·Ball·디자인 토큰·내장 DB(SQLite)
src/ads/          AdMob 배너·전면광고 (자기완결 선택 모듈)
assets/           아이콘·스플래시 마크 (자리표시)
stubs/            실행 환경에 없는 모듈의 대역 (AdMob·SQLite)
plugins/          prebuild 가 네이티브 프로젝트를 만들 때 끼우는 설정 패치
```

## 채워야 할 값
- `.env` — AdMob 앱 ID·광고 단위 ID 6개. `.env.example` 을 복사해 채운다. 저장소는 공개 전제라 커밋하지 않고, 비어 있으면 `app.config.ts` 가 빌드를 멈춘다. EAS 빌드는 같은 이름을 `eas env:create` 로 넣는다
- `app.json` — 번들 ID
- `assets/*.png` — 번호 볼 3개를 그린 자리표시 이미지다. 최종 아이콘·스플래시로 교체할 것
