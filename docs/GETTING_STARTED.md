# 실행

[목차로 돌아가기](../README.md)

## 명령

```bash
npm install
npm start                # Expo 개발 서버 → QR 을 Expo Go 로 찍는다
npm run ios              # iOS 시뮬레이터에서 Expo Go 로 열기
npm run android          # 설치해 둔 개발 빌드를 안드로이드 에뮬레이터·기기에서 열기
npm run web              # 브라우저에서 열기 (react-native-web)

npm test
npm run lint
npm run typecheck
npm run e2e              # 화면 흐름 검증 + 전체 화면 캡처 (e2e/shots/)
npm run docs:shots       # 문서용 화면 캡처 (docs/images/)
```

`npm run e2e` 의 시나리오와 `e2e/shots/` 의 캡처는 지금 화면으로 바뀌기 전 기준이다. 아직 새 화면에 맞추지 않았다.

## Expo Go 로 도는 것 / 안 도는 것

`npm start`·`npm run ios`·`npm run web` 은 `EXPO_GO=1` 을 붙여 **AdMob 만 대역**으로 바꾼다 (`stubs/googleMobileAds.js`).

Expo Go 에는 광고 SDK 가 없어서 그대로 두면 앱이 뜨자마자 죽는다. 광고 지면은 자리만 그린다.

카메라·QR 인식·저장·햅틱·화면 전환은 전부 진짜로 돈다.

이 프로젝트는 **Expo SDK 57** 이다.

- iOS: Expo Go 로 돈다. 알림 경고만 뜬다
- 안드로이드: Expo Go 로 못 돈다. `expo-notifications` 가 안드로이드 Expo Go 에서 불러오는 순간 오류를 낸다.
  그래서 `npm run android` 는 Expo Go 가 아니라 개발 빌드를 연다 — 아래 네이티브 빌드로 먼저 한 번 설치한다
- 광고까지 확인: 아래 네이티브 빌드를 쓴다

## 네이티브 빌드 (광고·실제 용지 QR 확인용)

```bash
npm run prebuild        # expo prebuild --clean — ios/·android/ 생성
npm run ios:native      # expo run:ios   (Xcode 필요)
npm run android:native  # expo run:android (Android SDK + JDK 17↑ 필요)
npm run start:dev-client  # 이미 설치된 개발 빌드에 붙는 개발 서버
```

이 경로에는 대역이 하나도 끼지 않는다 — AdMob 실물이 들어간다.

`ios/`·`android/` 는 커밋하지 않는다. `app.json`·`app.config.ts` 가 원본이고 prebuild 가 언제든 다시 만든다.

앱 아이콘·스플래시 그림을 바꾸면 prebuild 부터 다시 해야 기기에 보인다.

시뮬레이터가 없다면 한 번만 준비한다:

```bash
xcodebuild -downloadPlatform iOS       # iOS 런타임 (기기는 Xcode 가 함께 만든다)
sdkmanager "system-images;android-35;google_apis;arm64-v8a"
avdmanager create avd -n lotto-pixel -k "system-images;android-35;google_apis;arm64-v8a" -d pixel_7
```

## 채워야 할 값

- `.env` — AdMob 앱 ID 2개와 배너 광고 단위 ID 2개. `.env.example` 을 복사해 채운다.
  저장소는 공개 전제라 커밋하지 않고, 비어 있으면 `app.config.ts` 가 빌드를 멈춘다.
  EAS 빌드는 같은 이름을 `eas env:create` 로 넣는다
- `app.json` — 번들 ID (지금은 `com.example.lottolog`)
