/**
 * 문서용 화면 캡처 — 실제 앱 화면을 찍어 docs/images 에 둔다 (docs/SCREENS.md 가 쓴다).
 * 화면이 바뀌면 `npm run docs:shots` 한 줄로 그림을 바꾼다.
 * 대역·시드·헬퍼는 E2E 하네스(e2e/capture.js)의 것을 그대로 쓴다.
 */
const path = require('path');
const { chromium } = require('playwright');
const {
  NUMBERS, BEFORE_DRAW, AFTER_DRAW, QR_TWO_GAMES, ticket, serve, openApp, tap, tapExact, settle,
} = require('../e2e/capture');

const OUTPUT_DIR = path.resolve(__dirname, '../docs/images');
const CELEBRATION_DISMISS = '화면을 누르면 닫혀요';
const WAITING = { tickets: [ticket(1237, [NUMBERS.none, NUMBERS.rank5])], draws: [1236], time: BEFORE_DRAW };
/** 1237회 결과를 앱이 처음 받는 상황 — 축하 연출이 한 번 뜬다 */
const FIFTH_PRIZE = { tickets: [ticket(1237, [NUMBERS.none, NUMBERS.rank5, NUMBERS.none])], draws: [1236], time: AFTER_DRAW };
const SECOND_PRIZE = { tickets: [ticket(1237, [NUMBERS.rank2, NUMBERS.none])], draws: [1236], time: AFTER_DRAW };

async function open(page, screenPath) {
  await page.goto(new URL(screenPath, page.url()).toString(), { waitUntil: 'networkidle' });
}

async function dismissCelebration(page) {
  await tap(page, CELEBRATION_DISMISS);
  await settle(page, 1500);
}

const SHOTS = [
  { name: 'onboarding', options: { onboarded: false }, prepare: async () => {} },
  { name: 'home-empty', options: { draws: [1236] }, prepare: async () => {} },
  { name: 'home-waiting', options: WAITING, prepare: async () => {} },
  { name: 'home-won', options: FIFTH_PRIZE, prepare: dismissCelebration },
  { name: 'home-dark', options: { ...FIFTH_PRIZE, dark: true }, prepare: dismissCelebration },
  {
    name: 'home-prizes',
    options: FIFTH_PRIZE,
    prepare: async (page) => {
      await dismissCelebration(page);
      await page.getByRole('tab', { name: '당첨금액' }).locator('visible=true').first().click({ timeout: 8000 });
    },
  },
  {
    name: 'round-select',
    options: FIFTH_PRIZE,
    prepare: async (page) => {
      await dismissCelebration(page);
      await page.getByRole('button', { name: '회차 선택 열기' }).locator('visible=true').first().click({ timeout: 8000 });
    },
  },
  {
    name: 'payout-sheet',
    options: FIFTH_PRIZE,
    prepare: async (page) => {
      await dismissCelebration(page);
      await tap(page, '받는 방법');
    },
  },
  { name: 'celebration-card', options: FIFTH_PRIZE, prepare: async () => {} },
  { name: 'celebration-full', options: SECOND_PRIZE, prepare: async () => {} },
  {
    name: 'scan-confirm',
    options: {},
    prepare: async (page) => {
      await open(page, '/scan');
      await settle(page, 1500);
      await page.evaluate((raw) => window.__scanQr(raw), QR_TWO_GAMES);
    },
  },
  {
    name: 'manual',
    options: {},
    prepare: async (page) => {
      await open(page, '/manual');
      await settle(page, 1500);
      for (const number of [3, 11, 17, 26]) {
        await tapExact(page, number);
      }
    },
  },
  { name: 'settings', options: {}, prepare: async (page) => open(page, '/settings') },
];

async function main() {
  const server = await serve();
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM });
  for (const shot of SHOTS) {
    const { context, page } = await openApp(browser, shot.options);
    await settle(page, 3500);
    await shot.prepare(page);
    await settle(page, 1500);
    await page.screenshot({ path: path.join(OUTPUT_DIR, `${shot.name}.png`) });
    await context.close();
  }
  await browser.close();
  server.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
