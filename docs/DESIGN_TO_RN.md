# 디자인 → RN 전환 규칙

파이프라인: **디자인 화면 추가 → RN 화면 생성 → 광고 슬롯 삽입 및 API 연결 → 스토어 빌드**.
매번 같은 결과가 나오도록 아래 매핑을 기계적으로 적용한다.

## 1. 디자인 화면 추가 → RN 화면 생성

디자인 원본은 `.dc.html` 프로토타입이다. 화면 하나는 `<sc-if value="{{isX}}">` 블록 하나에 대응한다.

| 프로토타입 | RN |
|---|---|
| `{{isSplash}}` | `src/onboarding/screens/Bootstrap.tsx` (진입 판정 중 화면) |
| `{{isOnboarding}}` | `src/onboarding/screens/Onboarding.tsx` |
| `{{isHomeFull}}` / `{{isHomeEmpty}}` | `src/home/screens/Home.tsx` (같은 화면의 두 상태 — `isEmpty`) |
| `{{isScan}}` | `src/scan/screens/Scan.tsx` |
| `{{isManual}}` | `src/manual/screens/Manual.tsx` |
| `{{isDetail}}` | 홈 `src/home/components/PurchasedTickets.tsx` (용지 탭으로 고른 카드 아래 결과·삭제 — 상세 화면은 홈에 합쳤다). 지난 회차도 홈에서 회차를 골라 본다 |
| `{{isHistory}}` | 홈의 `src/round/components/RoundSelectSheet.tsx` (회차 버튼을 누르면 올라오는 시트 — 이전 회차 화면을 합쳤다) |
| `{{isUnavailable}}` | `src/draw/screens/Unavailable.tsx` |
| `{{hasCelebration}}` | `src/draw/components/Celebration.tsx` (홈 위에 겹침) |
| 바텀시트 (`sheet*`) | 같은 파일 안 `<Modal>` 또는 조건부 `<View>` |

요소 매핑:

| 프로토타입 | RN |
|---|---|
| `<div style="display:flex">` | `<View style={{ flexDirection: 'row' }}>` |
| 텍스트를 가진 `<span>`·`<div>` | `<Text>` |
| `onClick=` | `<Pressable onPress=>` (핸들러는 훅에서 온다) |
| `overflow:auto` | `<ScrollView>` |
| `<sc-for list>` | `.map()` 또는 20행 이상이면 `<FlatList>` |
| `position:absolute; bottom:` | 동일 |
| 상태바·홈 인디케이터 목업 | 삭제. `SafeAreaView` 가 대신한다 |
| 데모 칩 (`빈 상태`·`추첨 시뮬레이션`) | **전환하지 않는다.** 프로토타입 전용 |

변환 시 지킬 것:
- 색·간격 리터럴을 그대로 옮기지 않는다. `src/common/design/tokens.ts` 이름으로 치환
  (`#3182F6` → `palette.brand`, `#E8590C` → `palette.highlight`, `#8B95A1` → `theme.sub`)
- 프로토타입의 화면 문구는 각 도메인의 `enums/messages.ts` 로 옮긴다. JSX 인라인 문자열 금지
- 프로토타입 로직 클래스의 계산(`judge`·`summary`·`rankText`)은 다시 쓰지 않는다.
  이미 `src/common/lib/lottoRules.ts` 와 `src/home/hooks/useHome.ts` 에 있다
- 화면에는 상태를 두지 않는다. 필요한 값은 훅이 계산해 내려준다

## 2. 광고 슬롯 삽입

- 배너: `AD_POLICY.bannerScreens` 화면의 최하단에 `<AdBanner />`. 스크롤 컨테이너 **밖**
- 스크롤 하단 여백 = 배너 높이 + CTA 높이 + 24
- 전면광고: 티켓 저장 성공 직후에만 `showInterstitialIfReady()`
- 결과 공개 화면(홈 판정 직후·티켓 상세)에서는 전면광고를 호출하지 않는다
- 새 지면을 추가할 때는 `src/ads/adConfig.ts` 에 단위 ID를 먼저 등록한다

## 3. API 연결

- 외부 호출은 각 도메인 `api/` 요청 함수로만. 화면·훅에서 `fetch` 금지
- 응답 타입은 각 도메인 `types/` 에 서버 필드 이름 그대로 둔다
- 상태코드 분기·도메인 변환은 각 도메인 `services/` 에서. 추첨 전 같은 예상 분기는 결과 enum,
  통신 실패는 `ServiceError`
- BFF 도입 시 `src/draw/api/draw.ts` 의 URL 과 `drawService` 변환부만 바꾼다

### 회차 조회 엔드포인트 (2026-08 기준)
```
GET https://www.dhlottery.co.kr/lt645/selectPstLt645InfoNew.do?srchDir=center&srchLtEpsd={회차}
```
동행복권 사이트 개편으로 예전 `common.do?method=getLottoNumber` 는 폐기됐다 —
브라우저로 열어도 홈으로 리다이렉트된다. 새 응답은 `data.list` 배열이고,
**아직 추첨하지 않은 회차는 실패가 아니라 빈 배열**로 온다.

| 도메인 | 서버 필드 |
|---|---|
| 회차 | `ltEpsd` |
| 당첨번호 | `tm1WnNo`~`tm6WnNo` |
| 보너스 | `bnsWnNo` |
| 추첨일 | `ltRflYmd` (`20260808` 숫자 — `drawService` 가 `2026-08-08` 로 바꾼다) |

`rnk1WnAmt`~`rnk3WnAmt` 로 1~3등 1게임당 당첨금도 함께 온다. 지금 화면은 쓰지 않는다
("1~3등은 회차마다 달라 앱이 알 수 없다"는 전제로 등수만 크게 보여준다) — 쓸지 정하면 그때 읽는다.

## 4. 스토어 빌드 체크리스트

```bash
npm run typecheck && npm test && npm run lint
npx expo prebuild --clean
```
- [ ] EAS 환경변수에 AdMob id 6개(`.env.example` 의 이름)가 실제 값으로 들어 있는가
- [ ] AdMob 콘솔에서 전면광고 단위의 빈도 제한(고급 설정 → Frequency capping)을 켰는가 — 앱 코드에는 노출 간격이 없다
- [ ] iOS ATT 문구(`NSUserTrackingUsageDescription`)가 있는가
- [ ] 개인정보처리방침에 광고 식별자 수집 고지가 있는가
- [ ] 버전·빌드 번호를 올렸는가
- [ ] 실기기에서 실제 용지 QR 이 인식되는가

## 5. 하지 말 것
- 디자인에 없는 화면·섹션·카피 추가
- 프로토타입의 데모 칩·시뮬레이션 로직 이관
- 임의 애니메이션 추가 (디자인에 있는 것만: 스캔 선·스플래시 볼 점프·등수별 축하 연출)
- 프로토타입 인라인 스타일 값 하드코딩
