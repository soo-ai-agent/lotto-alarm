# 행운의 로또 (React Native)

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
npm run android:native  # expo run:android (Android SDK 필요)
npm run start:dev-client  # 이미 설치된 개발 빌드에 붙는 개발 서버
```
이 경로에는 대역이 하나도 끼지 않는다 — AdMob 실물이 들어간다.

## 문서
- `CLAUDE.md` — 코드 규칙 (레이어, 화면 무상태, 결과 enum vs ServiceError, 메시지 enum, notify 단일 창구)
- `docs/HANDOFF.md` — 화면별 작업 지시와 현재 구현 상태
- `docs/DESIGN_TO_RN.md` — 디자인 → RN 전환 규칙, 광고 슬롯·API·빌드 체크리스트
- `docs/TICKET_QR.md` — 용지 QR 에 실제로 담긴 정보와 파싱 규칙
- `e2e/README.md` — E2E 하네스(무엇이 진짜고 무엇이 대역인지, 실행 방법)

디자인 원본은 프로젝트 루트의 `로또 기록 프로토타입.dc.html` 이다.

## 구조
```
app/              화면 (expo-router) — 진입·온보딩·홈·스캔·번호입력·상세·이전회차·연결불가
src/hooks/        화면 상태 (useHome 조립 훅 + 단일책임 훅)
src/services/     업무 규칙·결과 enum·ServiceError
src/api/          동행복권 조회, 기기 저장소
src/lib/          로또 규칙·회차 주기·QR 파싱·내장 회차 데이터·HTTP·notify·listState
src/enums/        enum 선언 (도메인·결과·메시지)
src/types/        DTO·도메인 타입
src/components/   Ball, GameResult, 홈 조각, 축하 연출, 스캔 선 (+ *.styles.ts)
src/design/       토큰·테마 훅
src/ads/          AdMob 배너·전면광고
assets/           아이콘·스플래시 마크 (자리표시)
stubs/            Expo Go·웹에서 못 도는 모듈의 대역 (AdMob)
```

## 채워야 할 값
- `src/ads/adConfig.ts` — 프로덕션 광고 단위 ID
- `app.json` — AdMob 앱 ID (iOS/Android), 번들 ID
- `assets/*.png` — 번호 볼 3개를 그린 자리표시 이미지다. 최종 아이콘·스플래시로 교체할 것
