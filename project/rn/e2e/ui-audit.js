/** 기존 E2E 번들로 작은 화면·태블릿·긴 확인 시트를 검증한다. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { serve, openApp, tap, settle } = require('./capture');
const SHOTS = path.join(__dirname, 'ui-shots');
const BASE_URL = process.env.E2E_URL || `http://127.0.0.1:${process.env.E2E_PORT || 4173}/`;
const sizes = [[320, 740], [360, 800], [375, 812], [768, 1024], [1024, 768]];

async function checkManual(browser, width, height) {
  const { context, page } = await openApp(browser, { dark: width === 375 || width === 1024 });
  try {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => window.__seedDatabase("INSERT OR REPLACE INTO settings (key, value) VALUES ('text-size', 'LARGE')"));
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await tap(page, '첫 용지 등록하기');
    await tap(page, '번호 직접 입력');
    for (let index = 0; index < 4; index += 1) await tap(page, '+');
    const remove = page.getByRole('button', { name: '게임 삭제', exact: true });
    const bounds = await remove.boundingBox();
    assert(bounds.x >= 0 && bounds.x + bounds.width <= width, '게임 삭제가 화면을 벗어남');
    const number = page.getByRole('button', { name: '1', exact: true });
    const target = await number.boundingBox();
    assert(target.width >= 44 && target.height >= 44, '번호 터치 영역이 44pt보다 작음');
    for (let value = 1; value <= 6; value += 1) {
      await page.getByRole('button', { name: String(value), exact: true }).last().click();
    }
    assert.equal(await page.getByRole('button', { name: '7', exact: true }).isDisabled(), true);
    assert.equal(await page.getByRole('button', { name: '다른 게임도 완성해 주세요' }).isDisabled(), true);
    assert.equal(await page.locator('[aria-label="6"][aria-selected="true"]').count(), 1);
    await page.screenshot({ path: path.join(SHOTS, `manual-${width}.png`) });
    console.log(`PASS manual ${width}×${height}, large text`);
  } finally { await context.close(); }
}

async function checkSheet(browser) {
  const { context, page } = await openApp(browser, {});
  try {
    await page.setViewportSize({ width: 320, height: 568 });
    await tap(page, '첫 용지 등록하기');
    const qr = 'http://m.dhlottery.co.kr/qr.do?method=winQr&v=1237' + 'q031117263442'.repeat(5);
    await page.evaluate((value) => window.__scanQr(value), qr);
    await settle(page);
    const save = page.getByRole('button', { name: '저장하기', exact: true });
    await save.scrollIntoViewIfNeeded();
    const bounds = await save.boundingBox();
    assert(bounds.y >= 0 && bounds.y + bounds.height <= 568, '저장 버튼에 접근할 수 없음');
    await page.screenshot({ path: path.join(SHOTS, 'sheet-320.png') });
    await page.keyboard.press('Escape');
    await settle(page);
    assert.equal(await save.count(), 0, '시트 닫기 실패');
    console.log('PASS five-game sheet scroll and dismiss, 320×568');
  } finally { await context.close(); }
}

(async () => {
  fs.mkdirSync(SHOTS, { recursive: true });
  const server = await serve();
  const browser = await chromium.launch({ executablePath: process.env.E2E_CHROMIUM || chromium.executablePath() });
  try {
    for (const [width, height] of sizes) await checkManual(browser, width, height);
    await checkSheet(browser);
  } finally { await browser.close(); server.close(); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
