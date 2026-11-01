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
/** 잘라 낼 영역(기기 포인트) — 카드 좌우에 8pt 씩 바탕을 남겨 가장자리가 잘리지 않게 한다. 세로는 단계마다 다르다 */
const CROP_LEFT = 8;
const CROP_WIDTH = 359;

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
      await tap(page, '첫 용지 등록하기');
      await expectVisible(page, ['용지 하단의 QR 코드를 비춰주세요']);
    },
    crop: async (page) => {
      const guide = await page.getByText('용지 하단의 QR 코드를 비춰주세요', { exact: true }).boundingBox();
      const body = await page.getByText('인식되면 자동으로 등록돼요', { exact: true }).boundingBox();
      return { top: guide.y - 28 - 236 - 8, height: body.y + body.height - (guide.y - 28 - 236) + 16 };
    },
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
      await expectVisible(page, ['당첨번호', '5등']);
      // 알림 권한 카드가 당첨번호와 용지 사이에 끼면 한 장에 둘이 안 들어간다
      await tap(page, '나중에');
    },
    // 당첨번호 카드(280pt)부터 용지 카드 아래(573pt)까지
    crop: async (page) => {
      const draw = await page.getByText('당첨번호', { exact: true }).locator('..').boundingBox();
      const card = await page.getByRole('button', { name: '이 용지 삭제' }).locator('..').locator('..').boundingBox();
      return { top: draw.y - 8, height: card.y + card.height - draw.y + 16 };
    },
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
      await tap(page, '1237회 · 이번 회차');
      await expectVisible(page, ['회차 선택', '1236회', '5,000원']);
    },
    // 회차 선택 시트의 제목부터 1235회 줄까지 — 시트 위쪽 둥근 모서리(212pt)는 빼고 시작한다
    crop: async (page) => {
      const title = await page.getByText('회차 선택', { exact: true }).boundingBox();
      const row = await page.getByText('1235회', { exact: true }).locator('..').locator('..').boundingBox();
      return { top: title.y - 8, height: row.y + row.height - title.y + 16 };
    },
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
    const crop = await shot.crop(page);
    const file = path.join(OUT_DIR, `${shot.name.toLowerCase().replace(/_/g, '-')}.png`);
    await page.screenshot({
      path: file,
      clip: { x: CROP_LEFT, y: crop.top, width: CROP_WIDTH, height: crop.height },
    });
    ratios[shot.name] = Number((CROP_WIDTH / crop.height).toFixed(4));
    await context.close();
    console.log(`${shot.name} → ${path.relative(process.cwd(), file)} (${CROP_WIDTH}x${crop.height})`);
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
