# 행운의 로또 — Claude Code 핸드오프

디자인 원본: 프로젝트 루트 `로또 기록 프로토타입.dc.html` (브라우저에서 열면 모든 화면·상태가 클릭으로 동작).
`../CLAUDE.md`(코드 규칙)와 `DESIGN_TO_RN.md`(전환 규칙)를 먼저 읽는다.

## 확정된 스택
React Native CLI (bare) + Expo modules, `expo-router`, TypeScript strict.
광고는 `react-native-google-mobile-ads`(배너 + 전면). 회차 조회는 동행복권 공개 엔드포인트 직접 호출 —
BFF 도입 시 `src/api/draw.ts` 와 `src/services/drawService.ts` 의 변환부만 교체한다.

## 현재 상태
| 영역 | 상태 |
|---|---|
| `src/lib` 도메인 규칙·회차·QR | 완료 + 테스트 |
| `src/api` 조회·저장소 | 완료 |
| `src/services` 결과 enum·ServiceError | 완료 + drawService 테스트 |
| `src/hooks` useTicketStore·useDrawCheck·useHome | 완료 |
| `src/enums` 도메인·결과·메시지 | 완료 |
| `src/components` Ball·GameResult | 완료 |
| `src/design` 토큰·테마 | 완료 |
| `src/ads` 배너·전면 | 완료 (실 광고 단위 ID만 채우면 됨) |
| `app/_layout.tsx`·`app/index.tsx`·`app/onboarding.tsx` | 완료 (스플래시 유지 → 첫 실행 판정 → 온보딩) |
| `app/home.tsx` 홈 | 구현됨 (`useHome`) — 지난 회차 허이로·이번 회차·인라인 재시도·배너 |
| `app/scan.tsx`·`app/manual.tsx`·`app/ticket/[id].tsx`·`app/history.tsx` | 구현됨 (`useScan`·`useManualEntry`·`useTicketDetail`·`useHistory`) |

## 화면 작업 방식
화면은 훅 1개 호출 + JSX 만. `useState`/`useEffect` 를 화면에 두지 않는다.
`app/index.tsx` 는 이미 있는 `useHome()` 을 쓰고, 나머지 화면은 같은 방식으로
`useScan`·`useManualEntry`·`useTicketDetail`·`useHistory` 를 먼저 만든 뒤 JSX 를 붙인다.
서비스 함수는 이미 있다 — `registerFromQr`·`registerManual`·`removeTicket`·`fetchDraw`.

### 진입 흐름 (구현됨)
`app/index.tsx` 가 `useBootstrap()` 으로 첫 실행을 판정한다. 스플래시는 `expo-splash-screen`
네이티브 이미지(`assets/splash-icon.png` 필요)가 담당하고, 판정이 끝나면 숨긴 뒤
`/onboarding` 또는 `/home` 으로 `replace` 한다. 온보딩 완료 여부는
`src/api/onboardingStorage.ts` 에 저장된다.

### `app/home.tsx` — 홈 (`useHome`)
- 상단: "지난 회차 결과" 라벨 + `{round}회 당첨번호` + 추첨일 + 번호 6개 + 보너스
- 밴드(`theme.band`, 높이 10)로 구분
- 하단: "이번 회차"(브랜드색) + 상태 칩(`statusLabel`) + 우측 "이전 회차 보기 ›"
- 티켓이 있으면 `headline` + "내 번호" 게임 목록, 없으면 미등록 헤드라인
- `onRefresh` 로 당겨서 새로고침, `inlineErrorMessage` 는 인라인 배너 + `onRetry`
- 하단 고정: QR 스캔 CTA + `AdBanner`

### `app/scan.tsx`
`expo-camera` `CameraView`(QR만) → `registerFromQr` → 결과 enum 분기
(`OK` 저장 시트 후 홈 복귀 + `showInterstitialIfReady()`, `DUPLICATED` 중복 시트, `INVALID_QR` 무시).
하단 "번호 직접 입력" → `/manual`. 이 화면에는 배너를 두지 않는다.

### `app/manual.tsx`
게임 탭 A~E(최대 5), 슬롯 6칸, 선택방식 3개, 1~45 그리드.
6개 채우면 나머지 흐림, 재탭 해제. 모든 게임이 완성일 때만 저장 활성화 → `registerManual`.

### `app/ticket/[id].tsx`
헤드라인은 결과에 따라 (낙첨 "이번엔 스치지 않았어요" / 당첨 "{금액} 당첨됐어요").
당첨번호 카드 + 게임별 맞은 번호(원색)/틀린 번호(외곽선, `BallRow` 의 `matched`).
삭제는 `notify.confirm` → `removeTicket`.

### `app/history.tsx`
`formatMonthKey` 로 월별 섹션. 이번 회차는 제외. 행: 회차 / 추첨일·게임 수 / 결과 요약 / ›

## 반드시 지킬 제약
1. 낙첨을 실패로 연출하지 않는다 — 경고색·X 아이콘·위로 문구 금지
2. 1·2등만 `palette.highlight` (`isHighlightRank`). 3~5등은 잉크색 볼드
3. 햅틱은 `useDrawCheck` 한 곳에서만
4. 판정 중에는 해당 회차만 표시. 전체 화면 로딩 금지
5. 조회 실패는 인라인. 팝업은 삭제 확인만
6. 번호 색은 `ballColor()` 만 사용

## 남은 미검증 항목
- 용지 QR 실제 포맷 — `src/lib/ticketQr.ts` 를 실기기 스캔으로 검증
- 1~3등 당첨금은 회차별이라 별도 조회 필요 (현재 4·5등만 고정값)
- 동행복권 엔드포인트 차단 정책 변경 가능성 → 인라인 재시도로 이미 처리
