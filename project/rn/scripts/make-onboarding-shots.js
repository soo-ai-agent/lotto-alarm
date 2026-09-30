/**
 * 온보딩에 넣을 화면 캡처를 만든다. 손으로 그리지 않고 **실제 앱 화면**을 찍으므로
 * 화면 디자인이 바뀌면 이 스크립트를 다시 돌리는 것만으로 온보딩 그림이 교체된다.
 *
 *   npm run e2e:build                        (먼저 웹 번들을 만든다)
 *   E2E_CHROMIUM=<크롬> node scripts/make-onboarding-shots.js
 *
 * 대역·시드·헬퍼는 e2e/capture.js 것을 그대로 쓴다 — 복사하면 두 곳이 갈린다.
 * 단계를 늘리려면 SHOTS 에 한 항목을 더하고 src/onboarding/enums/onboarding.ts 에 같은 이름의 멤버를 만든다.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { NUMBERS, AFTER_DRAW, BEFORE_DRAW, ticket, serve, openApp, expectVisible, tap, settle } = require('../e2e/capture');

const OUT_DIR = path.resolve(__dirname, '../assets/onboarding');
/** 잘라 낼 영역의 가로 폭(기기 포인트) — 좌우 여백을 뺀 화면 폭이다. 세로는 단계마다 다르다 */
const CROP_WIDTH = 327;

/**
 * 한 단계 = 앱을 어떤 상태로 열고, 어디까지 조작하고, 화면의 어느 구간을 자를지(crop).
 * 자른 크기는 image-sizes.json 에 적히고 화면이 그 비율로 그린다 — 여기 숫자만 고치면 화면이 따라온다.
 * name 은 OnboardingStep 멤버와 같아야 한다 — 그래야 코드가 이름으로 그림을 찾는다.
 */
const SHOTS = [
  {
    name: 'SCAN',
    options: { draws: [1236], offlineRounds: 'all' },
    steps: async (page) => {
      await tap(page, '첫 용지 스캔하기');
      await expectVisible(page, ['용지 하단의 QR 코드를 비춰주세요']);
    },
    crop: { top: 196, height: 372 },
  },
  {
    name: 'AUTO_CHECK',
    options: {
      tickets: [ticket(1237, [NUMBERS.rank5, NUMBERS.none])],
      draws: [1236, 1237],
      time: AFTER_DRAW,
    },
    steps: async (page) => {
      // 5등은 축하 오버레이가 먼저 뜬다 — 닫아야 홈이 보인다. 낙첨만 있는 회차에는 안 뜨므로 조건부로 닫는다
      if (await page.locator('text=화면을 눌러 닫기').locator('visible=true').first().isVisible().catch(() => false)) {
        await tap(page, '화면을 눌러 닫기');
      }
      await expectVisible(page, ['구매 용지', '5등']);
    },
    crop: { top: 392, height: 272 },
  },
  {
    name: 'HISTORY',
    options: {
      // 1236 당첨번호(12·18·21·29·34·38)에서 3개를 맞춰 5등이 목록에 뜨게 한다
      tickets: [ticket(1236, [[12, 18, 21, 1, 2, 3]], 'seed-old', '2026-08-06T03:00:00.000Z')],
      draws: [1235, 1236],
      time: BEFORE_DRAW,
    },
    steps: async (page) => {
      await tap(page, '이전 회차 보기');
      await expectVisible(page, ['이전 회차', '1236회', '5,000원']);
    },
    crop: { top: 84, height: 290 },
  },
];

async function main() {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const ratios = {};
  for (const shot of SHOTS) {
    const { context, page } = await openApp(browser, shot.options);
    await shot.steps(page);
    await settle(page, 900);
    const file = path.join(OUT_DIR, `${shot.name.toLowerCase().replace(/_/g, '-')}.png`);
    await page.screenshot({
      path: file,
      clip: { x: 24, y: shot.crop.top, width: CROP_WIDTH, height: shot.crop.height },
    });
    ratios[shot.name] = Number((CROP_WIDTH / shot.crop.height).toFixed(4));
    await context.close();
    console.log(`${shot.name} → ${path.relative(process.cwd(), file)} (${CROP_WIDTH}x${shot.crop.height})`);
  }

  // 화면이 그림을 눌리지 않게 그리려면 잘라 낸 비율을 알아야 한다. 손으로 옮겨 적지 않고 여기서 내보낸다.
  fs.writeFileSync(path.join(OUT_DIR, 'image-sizes.json'), `${JSON.stringify(ratios, null, 2)}\n`);

  await browser.close();
  server.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
