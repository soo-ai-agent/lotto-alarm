/** 폰트 크기·줄바꿈·가로 넘침을 실제 화면으로 확인한다. 먼저 e2e:build 실행. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const h = require('./capture');
const BASE_URL = process.env.E2E_URL || `http://127.0.0.1:${process.env.E2E_PORT || 4173}/`;
const SHOTS = path.join(__dirname, 'layout-shots');
const profiles = [
  { width: 320, height: 568, size: 'LARGE', dark: false },
  { width: 390, height: 844, size: 'NORMAL', dark: false },
  { width: 430, height: 932, size: 'LARGE', dark: true },
  { width: 768, height: 1024, size: 'NORMAL', dark: false },
  { width: 844, height: 390, size: 'LARGE', dark: true },
];
const results = [];

async function capture(page, profile, screen) {
  await h.settle(page);
  const overflow = await page.locator('div,button').evaluateAll((nodes) => nodes.filter((node) => {
    if (node.children.length || !node.textContent.trim() || !node.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
    const r = node.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= innerHeight || (r.left >= -1 && r.right <= innerWidth + 1)) return false;
    // 가로 페이지의 비활성 칸과 세로 스크롤 화면 바깥 콘텐츠는 잘림이 아니다.
    for (let p = node.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p); const box = p.getBoundingClientRect();
      if (['auto', 'scroll', 'hidden'].includes(s.overflowY) && (r.top >= box.bottom || r.bottom <= box.top)) return false;
      if (['auto', 'scroll'].includes(s.overflowX) && (r.left >= box.right || r.right <= box.left)) return false;
    }
    return true;
  }).map((node) => node.textContent));
  const file = `${profile.width}-${profile.size.toLowerCase()}-${screen}.png`;
  await page.screenshot({ path: path.join(SHOTS, file) });
  results.push({ profile, screen, overflow, file });
  console.log(`${overflow.length ? 'FAIL' : 'PASS'} ${profile.width} ${screen}${overflow.length ? ': ' + overflow.join(' / ') : ''}`);
}

async function audit(browser, profile) {
  const { context, page } = await h.openApp(browser, {
    tickets: [h.ticket(1237, [h.NUMBERS.rank5, h.NUMBERS.none])], draws: [1237], time: h.AFTER_DRAW, dark: profile.dark,
  });
  try {
    await page.setViewportSize({ width: profile.width, height: profile.height });
    await page.evaluate((size) => window.__seedDatabase(`INSERT OR REPLACE INTO settings (key,value) VALUES ('text-size','${size}')`), profile.size);
    for (const [route, title] of [['home', '설정'], ['settings', '글자 크기'], ['licenses', 'react-native'],
      ['manual', '번호 6개 선택'], ['scan', '번호 직접 입력'], ['unavailable', '결과를 불러오지 못했어요']]) {
      await page.goto(BASE_URL + route, { waitUntil: 'networkidle' });
      await h.expectVisible(page, [title]);
      if (route === 'scan') {
        const guide = page.getByText('인식되면 자동으로 등록돼요', { exact: true });
        await guide.scrollIntoViewIfNeeded();
        const body = await guide.boundingBox();
        const action = await page.getByText('번호 직접 입력', { exact: true }).boundingBox();
        assert(body.y + body.height <= action.y, '스캔 안내와 하단 버튼이 겹침');
      }
      await capture(page, profile, route);
      if (route === 'home') {
        await page.getByRole('button', { name: /1237회 · 이번 회차/ }).click();
        await h.expectVisible(page, ['회차 선택']);
        await capture(page, profile, 'round-sheet');
        await page.keyboard.press('Escape');
        await h.settle(page, 1800);
        await page.getByRole('button', { name: '이 용지 삭제' }).scrollIntoViewIfNeeded();
        await capture(page, profile, 'ticket');
        await page.getByRole('button', { name: '이 용지 삭제' }).click();
        await h.expectVisible(page, ['이 용지를 삭제할까요?']);
        await capture(page, profile, 'delete-sheet');
      }
    }
    await page.goto(BASE_URL + 'onboarding', { waitUntil: 'networkidle' });
    for (let step = 1; step <= 3; step += 1) {
      await h.expectVisible(page, [`STEP ${step} / 3`]);
      await capture(page, profile, `onboarding-${step}`);
      if (step < 3) await h.tap(page, '다음');
    }
  } finally { await context.close(); }
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const server = await h.serve();
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM || chromium.executablePath() });
  try {
    for (let index = 0; index < profiles.length; index += 2) {
      await Promise.all(profiles.slice(index, index + 2).map((profile) => audit(browser, profile)));
    }
    fs.writeFileSync(path.join(SHOTS, 'results.json'), JSON.stringify(results, null, 2));
    assert.equal(results.filter((result) => result.overflow.length).length, 0, '가로 넘침이 발견됨');
    console.log(`PASS ${results.length} layout captures`);
  } finally { await browser.close(); server.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
