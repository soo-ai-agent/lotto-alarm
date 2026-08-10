# 행운의 로또 (React Native)

로또 용지 QR을 스캔해 두면 앱을 열 때 자동으로 당첨 여부를 확인해주는 개인용 기록 앱.
서버·로그인·계정 없음. 데이터는 기기에만 저장.

## 시작
```bash
npm install
npx expo prebuild
npm run ios      # 또는 npm run android
npm test
npm run typecheck
npm run e2e      # 화면 흐름 검증 + 전체 화면 캡처 (e2e/shots/)
```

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
```

## 채워야 할 값
- `src/ads/adConfig.ts` — 프로덕션 광고 단위 ID
- `app.json` — AdMob 앱 ID (iOS/Android), 번들 ID
- `assets/splash-icon.png` — 스플래시 이미지 (번호 볼 마크)
