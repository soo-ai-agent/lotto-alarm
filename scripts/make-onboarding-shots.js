/**
 * 온보딩 소개 그림 — 실제 앱 화면의 윗부분을 찍어 assets/onboarding 에 둔다.
 * 화면 디자인이 바뀌면 `npm run onboarding:shots` 한 줄로 그림을 바꾼다 (코드는 손대지 않는다).
 * 대역·시드·헬퍼는 E2E 하네스(e2e/capture.js)의 것을 그대로 쓴다.
 */
const path = require('path');
const { chromium } = require('playwright');
const { NUMBERS, AFTER_DRAW, ticket, serve, openApp, settle } = require('../e2e/capture');

const OUTPUT_DIR = path.resolve(__dirname, '../assets/onboarding');
/** 온보딩의 그림 틀(240×352)과 같은 비율 — 화면 폭 375 의 윗부분 */
const CLIP = { x: 0, y: 0, width: 375, height: 550 };
const CELEBRATION_DISMISS = '화면을 누르면 닫혀요';
/** 1237회 결과를 앱이 처음 받는 상황 — 축하 연출이 한 번 뜬다 */
const JUDGED = { tickets: [ticket(1237, [NUMBERS.none, NUMBERS.rank5, NUMBERS.none])], draws: [1236], time: AFTER_DRAW };

async function dismissCelebration(page) {
  await page.locator(`text=${CELEBRATION_DISMISS}`).locator('visible=true').first().click({ timeout: 8000 });
  await settle(page, 1500);
}

const SHOTS = [
  {
    name: 'scan',
    options: {},
    prepare: async (page) => {
      await page.goto(new URL('/scan', page.url()).toString(), { waitUntil: 'networkidle' });
    },
  },
  { name: 'auto-check', options: JUDGED, prepare: dismissCelebration },
  {
    name: 'history',
    options: JUDGED,
    prepare: async (page) => {
      await dismissCelebration(page);
      await page.getByRole('button', { name: '회차 선택 열기' }).locator('visible=true').first().click({ timeout: 8000 });
    },
  },
];

async function main() {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM });
  for (const shot of SHOTS) {
    const { context, page } = await openApp(browser, shot.options);
    await settle(page, 3500);
    await shot.prepare(page);
    await settle(page, 1500);
    await page.screenshot({ path: path.join(OUTPUT_DIR, `${shot.name}.png`), clip: CLIP });
    await context.close();
  }
  await browser.close();
  server.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
