/**
 * E2E: 실제 화면·훅·서비스·도메인 규칙을 브라우저(react-native-web)에서 끝까지 돌린다.
 *
 * 대역으로 바꾼 것은 하드웨어에 묶인 부분뿐이다 — 카메라 미리보기(QR 문자열은 주입),
 * 햅틱, AdMob. 회차 조회는 Playwright 가 가로채 동행복권 응답 형식으로 돌려준다.
 * 저장은 진짜 SQLite(sql.js)를 쓴다 — 앱이 만든 스키마에 그대로 SQL 을 건다.
 *
 *   node e2e/capture.js            (사전: e2e/README.md 의 빌드·서빙 절차)
 */
const fs = require('fs');
const http = require('http');
const path = require('path');
const { chromium } = require('playwright');
const { makeQrVideo } = require('./fixtures/makeQrVideo');

const DIST_DIR = path.resolve(__dirname, 'dist');
const PORT = Number(process.env.E2E_PORT || 4173);
const BASE_URL = process.env.E2E_URL || `http://127.0.0.1:${PORT}/`;
const CHROMIUM = process.env.E2E_CHROMIUM || '/opt/pw-browsers/chromium';
const SHOT_DIR = path.resolve(__dirname, 'shots');
const PHONE = { viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 };

/** 1235·1236 은 실제 추첨 결과, 1237 은 아직 추첨 전이라 테스트용으로 만든 값이다 */
const DRAWS = {
  1235: { numbers: [6, 7, 11, 15, 39, 43], bonus: 20, date: '2026-08-01' },
  1236: { numbers: [12, 18, 21, 29, 34, 38], bonus: 10, date: '2026-08-08' },
  1237: { numbers: [3, 11, 17, 26, 34, 42], bonus: 7, date: '2026-08-15' },
};

const BEFORE_DRAW = new Date('2026-08-10T03:00:00Z'); // 월 12:00 KST — 1237 판매 중
const AFTER_DRAW = new Date('2026-08-15T12:00:00Z'); // 토 21:00 KST — 1237 추첨 직후


/** 실제 용지 QR 과 같은 형식 (docs/TICKET_QR.md) — 1237회 2게임 */
const QR_TWO_GAMES = 'http://m.dhlottery.co.kr/qr.do?method=winQr&v=1237q031117263442m010203040506';

/** 1237 당첨번호에서 역산한 등수별 게임 번호 */
const NUMBERS = {
  rank1: [3, 11, 17, 26, 34, 42],
  rank2: [3, 11, 17, 26, 34, 7],
  rank3: [3, 11, 17, 26, 34, 45],
  rank5: [3, 11, 17, 40, 44, 45],
  none: [1, 2, 4, 5, 6, 8],
};

const results = [];
let shotIndex = 0;

function ticket(round, games, id = 'seed-1', registeredAt = '2026-08-10T03:00:00.000Z') {
  return {
    id,
    round,
    games: games.map((numbers, index) => ({
      label: 'ABCDE'[index],
      mode: index === 0 ? '자동' : '수동',
      numbers,
    })),
    source: 'QR',
    registeredAt,
  };
}

/** 1~5등 1인당 당첨금 — 실제 1243회 응답 값 */
const PRIZE_FIELDS = { rnk1WnAmt: 2592525282, rnk2WnAmt: 45087397, rnk3WnAmt: 1443902, rnk4WnAmt: 50000, rnk5WnAmt: 5000 };
const PRIZE_COLUMN = Object.values(PRIZE_FIELDS).join(',');
/** 1~5등 당첨 게임 수 */
const WINNER_COUNT_FIELDS = { rnk1WnNope: 11, rnk2WnNope: 87, rnk3WnNope: 2904, rnk4WnNope: 146512, rnk5WnNope: 2439186 };
const WINNER_COUNT_COLUMN = Object.values(WINNER_COUNT_FIELDS).join(',');

function quote(text) {
  return `'${String(text).replace(/'/g, "''")}'`;
}

/**
 * 시나리오를 심는 SQL. 스키마는 앱이 만든 것을 그대로 쓴다 —
 * 여기서 CREATE TABLE 을 다시 쓰면 실제 스키마와 어긋나도 모르게 된다.
 */
function seedSql(tickets, drawRounds, onboarded) {
  const lines = [];
  for (const item of tickets) {
    lines.push(
      `INSERT INTO tickets (id, round, registered_at, source) VALUES ` +
        `(${quote(item.id)}, ${item.round}, ${quote(item.registeredAt)}, ${quote(item.source)});`,
    );
    item.games.forEach((game, position) => {
      lines.push(
        `INSERT INTO games (ticket_id, position, label, mode, numbers) VALUES ` +
          `(${quote(item.id)}, ${position}, ${quote(game.label)}, ${quote(game.mode)}, ${quote(game.numbers.join(','))});`,
      );
    });
  }
  for (const round of drawRounds) {
    const draw = DRAWS[round];
    lines.push(
      `INSERT INTO draws (round, draw_date, numbers, bonus, prizes, winner_counts) VALUES ` +
        `(${round}, ${quote(draw.date)}, ${quote(draw.numbers.join(','))}, ${draw.bonus}, ` +
        `${quote(PRIZE_COLUMN)}, ${quote(WINNER_COUNT_COLUMN)});`,
    );
  }
  if (onboarded) {
    lines.push(`INSERT INTO settings (key, value) VALUES ('onboarding-done', 'true');`);
  }
  return lines.join('\n');
}

/** 동행복권 응답 형식 그대로. 추첨 전 회차는 실패가 아니라 빈 목록이다 */
function drawBody(round) {
  const draw = DRAWS[round];
  if (draw === undefined) return { resultCode: null, resultMessage: null, data: { list: [] } };
  return {
    resultCode: null,
    resultMessage: null,
    data: {
      list: [
        {
          ltEpsd: round,
          ltRflYmd: Number(draw.date.replace(/-/g, '')),
          tm1WnNo: draw.numbers[0],
          tm2WnNo: draw.numbers[1],
          tm3WnNo: draw.numbers[2],
          tm4WnNo: draw.numbers[3],
          tm5WnNo: draw.numbers[4],
          tm6WnNo: draw.numbers[5],
          bnsWnNo: draw.bonus,
          ...PRIZE_FIELDS,
          ...WINNER_COUNT_FIELDS,
        },
      ],
    },
  };
}

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf' };

/** 내보낸 번들을 그대로 서빙한다. 없는 경로는 SPA 라우팅이라 index.html 로 넘긴다 */
function serve() {
  const server = http.createServer((request, response) => {
    const requested = path.join(DIST_DIR, new URL(request.url, BASE_URL).pathname);
    const file = fs.existsSync(requested) && fs.statSync(requested).isFile()
      ? requested
      : path.join(DIST_DIR, 'index.html');
    response.writeHead(200, { 'content-type': MIME[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

async function openApp(browser, options) {
  const {
    tickets = [],
    draws = [],
    onboarded = true,
    time = BEFORE_DRAW,
    dark = false,
    offlineRounds = [],
    realCamera = false,
  } = options;
  const context = await browser.newContext({ ...PHONE, colorScheme: dark ? 'dark' : 'light', locale: 'ko-KR' });
  const page = await context.newPage();

  page.on('pageerror', (error) => {
    throw new Error(`페이지 오류: ${error.message}`);
  });

  // 시각은 고정하되 흐르게는 해야 한다 — RN Animated 가 Date.now 로 프레임을 계산한다
  await page.clock.install({ time });
  await page.route(/dhlottery\.co\.kr/, (route) => {
    const round = Number(new URL(route.request().url()).searchParams.get('srchLtEpsd'));
    if (offlineRounds === 'all' || offlineRounds.includes(round)) return route.abort('connectionfailed');
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify(drawBody(round)),
    });
  });

  if (realCamera) {
    await context.grantPermissions(['camera']);
    await context.addInitScript(() => {
      window.__useRealCamera = true;
    });
  }

  // 첫 방문에서 앱이 DB 와 스키마를 만든다. 그 위에 시나리오를 심고 다시 연다
  await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  const sql = seedSql(tickets, draws, onboarded);
  if (sql !== '') {
    await page.waitForFunction(() => typeof window.__seedDatabase === 'function', null, { timeout: 8000 });
    await page.evaluate((statements) => window.__seedDatabase(statements), sql);
    // reload 는 지금 URL(/onboarding 등)을 다시 열 뿐이라 진입 판정이 돌지 않는다
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
  }
  return { context, page };
}

/** 보이는 화면 안에서만 찾는다 — 지나온 화면도 DOM 에 남아 있다 */
function visible(page, text) {
  return page.locator(`text=${text}`).locator('visible=true').first();
}

async function expectVisible(page, texts) {
  for (const text of texts) {
    await visible(page, text).waitFor({ state: 'visible', timeout: 8000 });
  }
}

/** 가짜 시계를 흘려 애니메이션을 끝까지 진행시킨다 */
async function settle(page, ms = 900) {
  await page.clock.runFor(ms);
  await page.waitForTimeout(150);
}

async function tap(page, text) {
  await visible(page, text).click({ timeout: 8000 });
  await settle(page);
}

/** 글자가 정확히 일치하는 것만 누른다 (번호 3 vs 13, 시트의 "삭제" vs "이 용지 삭제") */
/** 홈 용지 카드 머리줄의 삭제 버튼 — 글자는 '삭제' 지만 읽어 주는 이름은 '이 용지 삭제' 다 */
function deleteButton(page) {
  return page.getByRole('button', { name: '이 용지 삭제' }).locator('visible=true').first();
}

async function tapExact(page, text) {
  await page.getByText(String(text), { exact: true }).locator('visible=true').first().click({ timeout: 8000 });
  await settle(page, 300);
}

/** 오버레이는 페이드로 들어온다 — 투명한 채로 캡처되지 않았는지 확인한다 */
async function assertOverlayVisible(page) {
  await settle(page, 900);
  const opacity = await visible(page, '화면을 눌러 닫기').evaluate((node) => {
    const overlay = node.parentElement.parentElement;
    return Number(window.getComputedStyle(overlay).opacity);
  });
  if (opacity < 0.95) throw new Error(`축하 오버레이가 보이지 않는다 (opacity ${opacity})`);
}

/** 저장 결과는 화면이 아니라 DB 에서 확인한다 */
async function readTickets(page) {
  return page.evaluate(() =>
    window.__queryDatabase(
      'SELECT t.id, t.round, count(g.position) AS gameCount FROM tickets t' +
        ' LEFT JOIN games g ON g.ticket_id = t.id GROUP BY t.id ORDER BY t.round DESC',
    ),
  );
}

async function shoot(page, name) {
  await settle(page, 900);
  shotIndex += 1;
  const file = path.join(SHOT_DIR, `${String(shotIndex).padStart(2, '0')}-${name}.png`);
  await page.screenshot({ path: file });
  return path.basename(file);
}

/** 한 시나리오 = 실제 사용 흐름 하나. 확인이 통과해야 캡처한다 */
async function scenario(browser, name, options, steps) {
  const started = Date.now();
  const { context, page } = await openApp(browser, options);
  const shots = [];
  try {
    await steps(page, (label) => shoot(page, label).then((file) => shots.push(file)));
    results.push({ name, status: 'PASS', shots, ms: Date.now() - started });
  } catch (error) {
    const failShot = await shoot(page, `FAIL-${name}`).catch(() => null);
    results.push({ name, status: 'FAIL', shots, error: error.message, failShot });
  } finally {
    await context.close();
  }
}

async function main() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    throw new Error('e2e/dist 가 없다 — 먼저 npm run e2e:build');
  }
  fs.rmSync(SHOT_DIR, { recursive: true, force: true });
  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const server = await serve();
  const browser = await chromium.launch({ executablePath: CHROMIUM });

  // 1. 첫 실행 — 온보딩 3장을 거쳐 홈으로. 단계 수는 ONBOARDING_STEPS 에서 파생되므로 STEP 표시로 확인한다
  await scenario(browser, '첫 실행 온보딩', { onboarded: false }, async (page, capture) => {
    await expectVisible(page, ['STEP 1 / 3', '용지 QR을', '건너뛰기']);
    await capture('onboarding-1');
    await tap(page, '다음');
    await expectVisible(page, ['STEP 2 / 3', '결과가 채워져 있어요']);
    await capture('onboarding-2');
    await tap(page, '다음');
    await expectVisible(page, ['STEP 3 / 3', '그대로 남아요']);
    await capture('onboarding-3');
    await tap(page, '시작하기');
    await expectVisible(page, ['등록된 용지가', '첫 용지 등록하기']);
  });

  // 2. 빈 상태 — 조회를 전부 막아도 전에 저장해 둔 최근 회차가 있으면 연결 불가로 가지 않는다
  await scenario(browser, '홈 빈 상태 (조회 차단)', { draws: [1236], offlineRounds: 'all' }, async (page, capture) => {
    await expectVisible(page, ['행운의 로또 알리미', '등록된 용지가', '데이터는 이 기기에만 저장돼요', '첫 용지 등록하기']);
    if (!page.url().endsWith('/home')) throw new Error('저장된 회차가 있으면 연결 불가 화면으로 가면 안 된다');
    await capture('home-empty');
  });

  await scenario(browser, '홈 빈 상태 (다크)', { dark: true, draws: [1236], offlineRounds: 'all' }, async (page, capture) => {
    await expectVisible(page, ['행운의 로또 알리미', '등록된 용지가']);
    await capture('home-empty-dark');
  });

  // 2-1. 홈 로고를 누르면 스플래시처럼 종이 한 번 흔들리고 제자리로 돌아온다
  await scenario(browser, '홈 로고 누르면 종 울림', { draws: [1236], offlineRounds: 'all' }, async (page) => {
    await expectVisible(page, ['행운의 로또 알리미']);
    const mark = page.getByLabel('행운의 로또 알리미').locator('xpath=./div[1]');
    const angleOf = () => mark.evaluate((node) => getComputedStyle(node).transform);
    const resting = await angleOf();
    await page.getByLabel('행운의 로또 알리미').click();
    await page.clock.runFor(200);
    const swinging = await angleOf();
    if (swinging === resting) throw new Error(`눌러도 종이 흔들리지 않는다: ${swinging}`);
    await settle(page, 1200);
    if ((await angleOf()) !== resting) throw new Error('흔들린 뒤 제자리로 돌아오지 않는다');
  });

  // 3. QR 스캔 → 저장 확인 시트 → 저장 → 홈
  await scenario(browser, 'QR 스캔 후 저장·재시작 유지', { draws: [1236], offlineRounds: 'all' }, async (page, capture) => {
    await tap(page, '첫 용지 등록하기');
    await expectVisible(page, ['용지 하단의 QR 코드를 비춰주세요', '번호 직접 입력']);
    await capture('scan');

    await page.evaluate((raw) => window.__scanQr(raw), QR_TWO_GAMES);
    await expectVisible(page, ['1237회 용지를 저장할까요?', '2게임 · 2,000원 · 추첨일 8월 15일 (토)', '다시 스캔', '저장하기']);
    await capture('scan-confirm');

    await tap(page, '저장하기');
    await expectVisible(page, ['이번 회차', '추첨일자', '용지 추가하기']);
    await capture('home-waiting');

    // 내장 DB — 앱을 다시 열어도 남아 있어야 한다
    const saved = await readTickets(page);
    if (saved.length !== 1 || saved[0].gameCount !== 2) throw new Error('용지가 기기에 저장되지 않았다');
    await page.goto(BASE_URL, { waitUntil: 'networkidle' }); // 앱을 껐다 켠 것과 같다
    await expectVisible(page, ['추첨일자', '삭제']);
    await capture('home-after-restart');
  });

  // 4. 같은 용지를 다시 스캔하면 중복 안내
  await scenario(
    browser,
    '중복 용지 안내',
    { tickets: [ticket(1237, [DRAWS[1237].numbers, [1, 2, 3, 4, 5, 6]])], draws: [1236] },
    async (page, capture) => {
      await tapExact(page, '용지 추가하기');
      await page.evaluate((raw) => window.__scanQr(raw), QR_TWO_GAMES);
      await expectVisible(page, ['이미 등록된 용지예요', '1237회 · 8월 10일에 등록했어요', '기존 용지 보기']);
      await capture('scan-duplicate');

      // 이번 회차 용지는 홈에서 보인다
      await tap(page, '기존 용지 보기');
      await expectVisible(page, ['이번 회차', '삭제']);
      await deleteButton(page).waitFor({ state: 'visible', timeout: 8000 });
    },
  );

  // 5. 번호 직접 입력 — 게임 추가·선택·저장까지
  await scenario(browser, '번호 직접 입력', {}, async (page, capture) => {
    await tap(page, '첫 용지 등록하기');
    await tap(page, '번호 직접 입력');
    await expectVisible(page, ['1237', '번호를 입력해 주세요', '지우기', '자동', '수동', '반자동']);
    await capture('manual-empty');

    for (const number of [3, 11, 17]) await tapExact(page, number);
    await expectVisible(page, ['번호 3개 더 선택해 주세요']);
    await capture('manual-selecting');

    for (const number of [26, 34, 42]) await tapExact(page, number);
    await expectVisible(page, ['1게임 저장하기']);
    await capture('manual-ready');

    await tap(page, '1게임 저장하기');
    await expectVisible(page, ['이번 회차', '삭제']);
    await capture('home-after-manual');
  });

  // 5-1. 번호 직접 입력 — 지난 회차를 골라 저장하면 홈이 그 회차를 고른 채로 열린다
  await scenario(browser, '번호 직접 입력 (지난 회차)', { draws: [1236] }, async (page, capture) => {
    await tap(page, '첫 용지 등록하기');
    await tap(page, '번호 직접 입력');
    await tapExact(page, '1237회');
    await expectVisible(page, ['회차 선택', '1236회', '8월 8일']);
    await capture('manual-round-picker');

    await tapExact(page, '1235회');
    await expectVisible(page, ['1235회', '8월 1일 (토) 추첨']);
    for (const number of [1, 2, 3, 4, 5, 6]) await tapExact(page, number);
    await tap(page, '1게임 저장하기');
    await settle(page, 1200);
    await expectVisible(page, ['1235회', '당첨번호', 'A']);
  });

  // 5-2. 번호 직접 입력 — 6개를 고르면 다음 게임으로 넘어가고, 늘린 게임은 지울 수 있다
  await scenario(browser, '번호 직접 입력 (게임 이동·삭제)', {}, async (page) => {
    await tap(page, '첫 용지 등록하기');
    await tap(page, '번호 직접 입력');
    await tap(page, '+');
    await tapExact(page, 'A');
    for (const number of [1, 2, 3, 4, 5, 6]) await tapExact(page, number);
    // B 로 넘어왔으면 아직 비어 있어 저장할 수 없다
    await expectVisible(page, ['번호 6개 더 선택해 주세요']);

    await tap(page, '게임 삭제');
    await expectVisible(page, ['1게임 저장하기']);
  });

  // 6. 홈의 구매 용지 — 추첨 전. 용지 카드·삭제가 홈에 바로 있다
  await scenario(
    browser,
    '홈 구매 용지 (추첨 전)·삭제',
    { tickets: [ticket(1237, [DRAWS[1237].numbers, NUMBERS.none])], draws: [1236] },
    async (page, capture) => {
      await expectVisible(page, ['용지 QR 스캔 · 8월 10일 등록', '2게임']);
      await deleteButton(page).waitFor({ state: 'visible', timeout: 8000 });
      await capture('detail-waiting');

      await deleteButton(page).click();
      await settle(page, 300);
      await expectVisible(page, ['이 용지를 삭제할까요?', '삭제하면 되돌릴 수 없어요', '취소']);
      await capture('detail-delete-sheet');

      // 카드 머리줄 버튼도 글자가 '삭제' 라 시트(나중에 그려진다)의 것을 누른다
      await page.getByText('삭제', { exact: true }).locator('visible=true').last().click({ timeout: 8000 });
      await expectVisible(page, ['등록된 용지가', '첫 용지 등록하기']);
      if ((await readTickets(page)).length !== 0) throw new Error('삭제가 기기에 반영되지 않았다');
      await capture('home-after-delete');
    },
  );

  // 7. 등수별 축하 연출 — 저장해 둔 용지가 추첨 후 판정된다
  const celebrations = [
    { key: 'rank1', label: '1등', numbers: NUMBERS.rank1, expect: ['당첨됐어요', '1등', '당첨금은 판매점·은행에서 확인하세요'] },
    { key: 'rank2', label: '2등', numbers: NUMBERS.rank2, expect: ['당첨됐어요', '2등', '당첨금은 판매점·은행에서 확인하세요'] },
    { key: 'rank3', label: '3등', numbers: NUMBERS.rank3, expect: ['당첨됐어요', '3등', '기록에 남겼어요'] },
    { key: 'rank5', label: '5등', numbers: NUMBERS.rank5, expect: ['5등 당첨', '5,000원', '기록에 남겼어요'] },
  ];

  for (const item of celebrations) {
    await scenario(
      browser,
      `축하 연출 ${item.label}`,
      { tickets: [ticket(1237, [item.numbers, NUMBERS.none])], draws: [1236], time: AFTER_DRAW },
      async (page, capture) => {
        await expectVisible(page, [...item.expect, '화면을 눌러 닫기']);
        await capture(`celebration-${item.key}`);
        const haptics = await page.evaluate(() => window.__hapticCalls || []);
        if (haptics.length !== 1) throw new Error(`햅틱은 당첨 확인 순간 한 번만 — ${haptics.length}회`);
        await tap(page, '화면을 눌러 닫기');
        await expectVisible(page, ['이번 회차', '삭제']);
        await capture(`home-judged-${item.key}`);
      },
    );
  }

  // 8. 1등 축하 연출 (다크)
  await scenario(
    browser,
    '축하 연출 1등 (다크)',
    { tickets: [ticket(1237, [NUMBERS.rank1])], draws: [1236], time: AFTER_DRAW, dark: true },
    async (page, capture) => {
      await expectVisible(page, ['당첨됐어요', '1등', '화면을 눌러 닫기']);
      await assertOverlayVisible(page);
      await capture('celebration-rank1-dark');
    },
  );

  // 9. 낙첨 — 담담하게. 연출도 햅틱도 없다
  await scenario(
    browser,
    '낙첨 처리',
    { tickets: [ticket(1237, [NUMBERS.none])], draws: [1236], time: AFTER_DRAW },
    async (page, capture) => {
      await expectVisible(page, ['결과가', '확인됐어요', '낙첨']);
      if (await visible(page, '화면을 눌러 닫기').isVisible().catch(() => false)) {
        throw new Error('낙첨에는 축하 연출이 뜨면 안 된다');
      }
      const haptics = await page.evaluate(() => window.__hapticCalls || []);
      if (haptics.length !== 0) throw new Error('낙첨에는 햅틱이 없어야 한다');
      await capture('home-no-match');
    },
  );

  // 10. 판정된 홈 + 회차 선택 시트로 지난 회차 보기
  await scenario(
    browser,
    '판정 결과·회차 선택',
    {
      tickets: [
        ticket(1237, [NUMBERS.rank5, NUMBERS.none], 'seed-current'),
        ticket(1236, [[12, 18, 21, 1, 2, 3]], 'seed-past', '2026-08-05T03:00:00.000Z'),
      ],
      draws: [1235, 1236, 1237],
      time: AFTER_DRAW,
    },
    async (page, capture) => {
      await expectVisible(page, ['이번 회차', '5,000원', '당첨됐어요']);
      await capture('home-judged');

      await expectVisible(page, ['2게임', '5등', '낙첨', '1년 안에 받아요']);
      await capture('detail-judged');

      await tap(page, '1237회 · 이번 회차');
      await expectVisible(page, ['회차 선택', '2026년 8월', '1236회']);
      await capture('history');

      // 용지를 등록한 회차만 거른다 — 칩을 누르면 등록 없는 회차가 목록에서 빠진다
      // 시트는 이번 회차(1237)도 목록에 넣으므로 용지를 산 회차는 1237·1236 두 개다
      await tap(page, '내가 구매한 회차 2');
      await expectVisible(page, ['1236회']);
      if ((await page.getByText('1235회', { exact: true }).count()) > 0) {
        throw new Error('내가 구매한 회차 필터에 용지 없는 회차가 남아 있으면 안 된다');
      }
      await capture('history-filtered');
      await tap(page, '전체');
      await expectVisible(page, ['1235회']);

      // 용지를 산 회차 — 홈이 그 회차로 바뀌어 당첨번호와 내 용지 판정을 보인다
      await tapExact(page, '1236회');
      await expectVisible(page, ['1236회', '당첨번호', '5등', '5,000원']);
      await capture('history-round-with-ticket');
    },
  );

  await scenario(
    browser,
    '판정 결과 상세 (다크)',
    { tickets: [ticket(1237, [NUMBERS.rank5, NUMBERS.none])], draws: [1236, 1237], time: AFTER_DRAW, dark: true },
    async (page, capture) => {
      await expectVisible(page, ['5등', '낙첨']);
      await capture('detail-judged-dark');
    },
  );

  // 11. 일부 회차만 실패 — 인라인 재시도. 팝업도 화면 전환도 없다
  await scenario(
    browser,
    '조회 실패 (인라인)',
    {
      tickets: [
        ticket(1237, [NUMBERS.rank5], 'seed-current'),
        ticket(1234, [[1, 2, 3, 4, 5, 6]], 'seed-old', '2026-07-24T03:00:00.000Z'),
      ],
      draws: [1236],
      time: BEFORE_DRAW,
      offlineRounds: 'all',
    },
    async (page, capture) => {
      await expectVisible(page, ['결과를 확인하지 못했어요', '다시 시도', '삭제']);
      if (!page.url().endsWith('/home')) throw new Error('일부 실패는 화면을 바꾸지 않아야 한다');
      await capture('home-inline-error');
    },
  );

  // 12. 전부 실패 + 아는 회차 없음 — 연결 불가 전체 화면
  await scenario(
    browser,
    '연결 불가 화면',
    { tickets: [ticket(1237, [NUMBERS.rank5])], time: AFTER_DRAW, offlineRounds: 'all' },
    async (page, capture) => {
      await expectVisible(page, ['결과를 불러오지 못했어요', '다시 시도', '구매 용지만 보기', '등록한 용지는 기기에 그대로 있어요']);
      await capture('unavailable');
      await tap(page, '구매 용지만 보기');
      await expectVisible(page, ['이번 회차', '삭제']);
    },
  );

  // 13. 회차 선택 — 용지가 없어도 최근 회차가 전부 나오고, 저장 안 된 회차는 고를 때 조회한다
  await scenario(browser, '회차 선택 (용지 없는 회차)', { draws: [1236] }, async (page, capture) => {
    await tap(page, '1237회 · 이번 회차');
    await expectVisible(page, ['회차 선택', '2026년 8월', '1236회', '1235회']);
    await capture('history-without-tickets');

    // 1235 는 저장돼 있지 않다 — 고르면 실제로 조회해야 번호가 나온다
    await tapExact(page, '1235회');
    await settle(page, 1200);
    await expectVisible(page, ['1235회', '당첨번호', '이 회차 용지가']);
    for (const number of DRAWS[1235].numbers) {
      await page.getByText(String(number), { exact: true }).locator('visible=true').first().waitFor({ timeout: 8000 });
    }
    await capture('history-round-without-ticket');
  });

  // 13-1. 회차 선택 무한 스크롤 — 처음엔 20회차만 싣고, 목록 끝에 닿으면 더 오래된 회차가 붙는다
  await scenario(browser, '회차 선택 무한 스크롤', { draws: [1236] }, async (page) => {
    await tap(page, '1237회 · 이번 회차');
    await expectVisible(page, ['1236회']);
    const oldest = page.getByText('1217회', { exact: true });
    if ((await oldest.count()) > 0) throw new Error('처음부터 21번째 회차가 실려 있다');

    for (let attempt = 0; attempt < 20 && (await oldest.count()) === 0; attempt += 1) {
      await page.mouse.move(187, 400);
      await page.mouse.wheel(0, 1500);
      await settle(page, 300);
    }
    await oldest.first().scrollIntoViewIfNeeded();
    await oldest.first().waitFor({ state: 'visible', timeout: 8000 });
  });

  // 14. 설정 — 다크 모드·글자 크기는 기기에 저장돼 다시 열어도 유지된다
  await scenario(browser, '설정 유지', { draws: [1236] }, async (page, capture) => {
    const openSettings = async () => {
      await page.getByRole('button', { name: '설정' }).locator('visible=true').first().click({ timeout: 8000 });
      await settle(page);
      await expectVisible(page, ['추첨 결과 알림', '다크 모드', '글자 크기', '작게', '보통', '크게']);
    };
    const titleStyle = () =>
      visible(page, '글자 크기').evaluate((node) => {
        const style = window.getComputedStyle(node);
        return { fontSize: parseFloat(style.fontSize), color: style.color };
      });

    // 처음 설치하면 글자는 보통(디자인 원본)이다 — 보통이 선택된 채로 시작해야 한다
    await openSettings();
    const before = await titleStyle();
    const isNormalSelected = await page.getByRole('button', { name: '보통' }).getAttribute('aria-selected');
    if (isNormalSelected !== 'true') throw new Error('처음 설치했는데 보통이 선택돼 있지 않다');
    await capture('settings');

    await page.getByRole('switch', { name: '추첨 결과 알림' }).click();
    await page.getByRole('switch', { name: '다크 모드' }).click();
    await tapExact(page, '작게');
    const after = await titleStyle();
    if (!(after.fontSize < before.fontSize)) throw new Error(`작게를 골랐는데 글자가 그대로다 (${before.fontSize} → ${after.fontSize})`);
    if (after.color === before.color) throw new Error('다크 모드를 켰는데 글자색이 그대로다');
    if (!(await page.getByRole('switch', { name: '추첨 결과 알림' }).isChecked())) throw new Error('알림 스위치가 켜지지 않았다');
    await capture('settings-dark-small');

    const saved = await page.evaluate(() => window.__queryDatabase('SELECT key, value FROM settings ORDER BY key'));
    const values = Object.fromEntries(saved.map((row) => [row.key, row.value]));
    if (values['color-mode'] !== 'DARK' || values['text-size'] !== 'SMALL') {
      throw new Error(`설정이 기기에 저장되지 않았다: ${JSON.stringify(values)}`);
    }

    await page.goto(BASE_URL, { waitUntil: 'networkidle' }); // 앱을 껐다 켠 것과 같다
    await expectVisible(page, ['이번 회차']);
    await capture('home-dark-small');
    await openSettings();
    const restarted = await titleStyle();
    if (restarted.fontSize !== after.fontSize || restarted.color !== after.color) {
      throw new Error('다시 열었더니 다크 모드·글자 크기가 풀렸다');
    }
    if (!(await page.getByRole('switch', { name: '다크 모드' }).isChecked())) throw new Error('다크 모드 스위치가 꺼져 있다');
  });

  // 15. 로또 용지가 아닌 QR — 팝업 없이 안내 문구만 바뀐다
  //     (읽은 값 원문 표시는 __DEV__ 전용이라 프로덕션 번들인 이 하네스에서는 검증하지 않는다)
  await scenario(browser, '로또 QR 아님', {}, async (page, capture) => {
    await tap(page, '첫 용지 등록하기');
    await page.evaluate(() => window.__scanQr('https://example.com/not-a-lotto'));
    await settle(page, 600);
    await expectVisible(page, ['로또 용지의 QR이 아니에요']);
    await capture('scan-not-a-ticket');
  });

  await browser.close();

  // 16. 실제 광학 인식 — 가짜 카메라에 QR 영상을 물려 화면이 스스로 인식하게 한다
  const { y4mPath } = await makeQrVideo(QR_TWO_GAMES, path.resolve(__dirname, 'fixtures'));
  const cameraBrowser = await chromium.launch({
    executablePath: CHROMIUM,
    args: [
      '--use-fake-ui-for-media-stream',
      '--use-fake-device-for-media-stream',
      `--use-file-for-fake-video-capture=${y4mPath}`,
    ],
  });

  await scenario(
    cameraBrowser,
    '카메라로 실제 QR 인식',
    { draws: [1236], offlineRounds: 'all', realCamera: true },
    async (page, capture) => {
      await tap(page, '첫 용지 등록하기');
      // 주입 없이, 카메라에 비친 QR 만으로 확인 시트가 떠야 한다
      await settle(page, 1500);
      await expectVisible(page, ['1237회 용지를 저장할까요?', '2게임 · 2,000원']);
      const camera = await page.evaluate(() => ({
        isRealCamera: window.__useRealCamera === true,
        error: window.__cameraError,
      }));
      if (!camera.isRealCamera) throw new Error('실제 카메라 경로가 아니다');
      if (camera.error !== undefined) throw new Error(`카메라 오류: ${camera.error}`);
      await capture('scan-camera-recognized');

      await tap(page, '저장하기');
      await expectVisible(page, ['추첨일자', '삭제']);
      await capture('home-after-camera-scan');
    },
  );

  // 17. 오픈소스 라이선스 — 설정 맨 아래에서 들어가고, 누르면 그 자리에 라이선스 전문이 펼쳐진다
  await scenario(cameraBrowser, '오픈소스 라이선스', { draws: [1236] }, async (page, capture) => {
    const settingsButton = page.getByRole('button', { name: '설정' }).locator('visible=true').first();
    await settingsButton.click({ timeout: 8000 });
    await settle(page);
    await page.getByRole('button', { name: '오픈소스 라이선스' }).click({ timeout: 8000 });
    await settle(page);
    await expectVisible(page, ['react-native', 'react-native-google-mobile-ads', 'Apache-2.0']);
    await capture('licenses');

    await page.getByRole('button', { name: /^expo-sqlite/ }).click();
    await expectVisible(page, ['650 Industries', 'Permission is hereby granted']);
  });

  await cameraBrowser.close();
  server.close();
  report();
}

function report() {
  const failed = results.filter((item) => item.status === 'FAIL');
  console.log('\n=== E2E 결과 ===');
  for (const item of results) {
    const shots = item.shots.length > 0 ? ` — ${item.shots.join(', ')}` : '';
    console.log(`${item.status === 'PASS' ? '✓' : '✗'} ${item.name}${shots}`);
    if (item.error) console.log(`    ${item.error}`);
  }
  console.log(`\n${results.length - failed.length}/${results.length} 통과, 캡처 ${shotIndex}장 → e2e/shots/`);
  process.exit(failed.length === 0 ? 0 : 1);
}

// 온보딩 캡처 스크립트(scripts/make-onboarding-shots.js)가 같은 대역·시드로 화면을 띄우려고 이 헬퍼를 가져다 쓴다.
// 하네스를 복사하지 않아야 대역 응답 형식이 한 곳에서만 바뀐다.
module.exports = { DRAWS, NUMBERS, BEFORE_DRAW, AFTER_DRAW, QR_TWO_GAMES, ticket, serve, openApp, expectVisible, tap, tapExact, settle, PHONE, DIST_DIR };

if (require.main === module) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
