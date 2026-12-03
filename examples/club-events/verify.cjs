const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const { startServer } = require('./serve.cjs');
const uiOnly = process.argv.includes('--ui-only');
const expected = fs.readFileSync(path.join(__dirname, 'BRIEF.md'), 'utf8')
  .split(/\r?\n/).filter(line => /^\| e\d \|/.test(line)).map(line => {
    const [id, title, type, start, end, location] = line.split('|').slice(1, -1).map(v => v.trim());
    return { id, title, type, start, end, location };
  });
assert.equal(expected.length, 6, 'fixed brief must contain six expectations');
const evidence = path.join(__dirname, 'evidence');
fs.mkdirSync(path.join(evidence, 'downloads'), { recursive: true });

async function assertNoOverflow(page) {
  const overflowing = await page.evaluate(() => [...document.querySelectorAll('main, header, footer, button, dialog[open], .event-row, .event-info, .detail-body')]
    .filter(el => el.getBoundingClientRect().width && (el.getBoundingClientRect().left < -1 || el.getBoundingClientRect().right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 1))
    .map(el => el.id || el.className || el.tagName));
  assert.deepEqual(overflowing, [], 'core content and controls must not overflow');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
}

function checkDownload(file, event) {
  const raw = fs.readFileSync(file, 'utf8');
  assert.equal(raw.endsWith('\r\n'), true);
  assert.equal(raw.replace(/\r\n/g, '').includes('\n'), false, 'ICS requires CRLF');
  for (const line of raw.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, 'ICS line must be at most 75 UTF-8 octets');
  const unfolded = raw.replace(/\r\n[ \t]/g, '');
  const lines = unfolded.split('\r\n');
  assert.equal(lines.filter(l => l === 'BEGIN:VEVENT').length, 1);
  assert.ok(lines.includes('BEGIN:VCALENDAR'));
  assert.ok(lines.includes('END:VCALENDAR'));
  assert.ok(lines.includes('SUMMARY:' + event.title));
  assert.ok(lines.includes('LOCATION:' + event.location));
  assert.ok(lines.includes('UID:' + event.id + '@club-events.example.invalid'));
  for (const [key, field] of [['DTSTART', 'start'], ['DTEND', 'end']]) {
    const value = lines.find(line => line.startsWith(key + ':'))?.slice(key.length + 1);
    assert.match(value || '', /^\d{8}T\d{6}Z$/, 'calendar export uses explicit UTC');
    const parsed = new Date(value.replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})Z$/, '$1-$2-$3T$4:$5:$6Z'));
    assert.equal(parsed.getTime(), Date.parse(event[field].replace(' ', 'T') + ':00+09:00'), key + ' must equal the brief Korea time');
  }
}

(async () => {
  if (!uiOnly) execFileSync(process.execPath, ['--test', path.join(__dirname, 'events.test.cjs')], { stdio: 'inherit' });
  const { server, url } = await startServer(0);
  let browser;
  const result = { scope: 'synthetic direct-build case; Windows Chromium; no Edu verification', browserTimezone: 'America/Los_Angeles', mode: 'loopback only', widths: [], downloads: [], externalRequests: [], consoleErrors: [], axeViolations: [] };
  try {
    browser = await chromium.launch();
    for (const width of [390, 1280, 320, 768, 1024, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, timezoneId: 'America/Los_Angeles', acceptDownloads: true });
      const page = await context.newPage();
      page.on('pageerror', error => result.consoleErrors.push(error.message));
      page.on('console', message => { if (['error', 'warning'].includes(message.type())) result.consoleErrors.push(message.text()); });
      await page.route(/^https?:/, route => {
        if (new URL(route.request().url()).origin === url) return route.continue();
        result.externalRequests.push(route.request().url());
        return route.abort();
      });
      await page.goto(url);
      const rows = page.locator('.event-row');
      assert.equal(await rows.count(), 6);
      assert.match(await page.locator('body').innerText(), /합성 자료.*직접 제작 사례/);
      assert.deepEqual(await rows.locator('h3').allTextContents(), expected.map(e => e.title));
      await assertNoOverflow(page);
      for (const type of ['모임', '발표', '워크숍', '모임', '전체']) {
        const filter = page.getByRole('button', { name: type, exact: true });
        await filter.click();
        assert.equal(await filter.getAttribute('aria-pressed'), 'true');
        assert.deepEqual(await rows.locator('h3').allTextContents(), expected.filter(e => type === '전체' || e.type === type).map(e => e.title));
      }
      await page.screenshot({ path: path.join(evidence, width + '-list.png'), fullPage: true });
      const initialAxe = await new AxeBuilder({ page }).analyze();
      result.axeViolations.push(...initialAxe.violations.map(v => ({ width, state: 'list', id: v.id })));
      for (const [index, event] of expected.entries()) {
        const opener = page.getByRole('button', { name: event.title + ' 상세 보기', exact: true });
        await opener.click();
        const dialog = page.getByRole('dialog');
        assert.equal(await dialog.isVisible(), true);
        assert.equal(await dialog.locator('h2').textContent(), event.title);
        assert.equal(await dialog.locator('[data-location]').textContent(), event.location);
        assert.equal(await dialog.locator('[data-type]').textContent(), event.type);
        assert.deepEqual(await dialog.locator('time').evaluateAll(nodes => nodes.map(e => e.dateTime)), [event.start, event.end].map(v => v.replace(' ', 'T') + ':00+09:00'));
        for (const field of ['start', 'end']) {
          const [year, month, day] = event[field].slice(0, 10).split('-').map(Number);
          const text = await dialog.locator('[data-' + field + ']').innerText();
          assert.ok(text.startsWith(year + '년 ' + month + '월 ' + day + '일 '));
          assert.ok(text.endsWith(event[field].slice(11)));
        }
        await assertNoOverflow(page);
        if (index === 0) {
          await page.screenshot({ path: path.join(evidence, width + '-detail.png'), fullPage: true });
          const detailAxe = await new AxeBuilder({ page }).analyze();
          result.axeViolations.push(...detailAxe.violations.map(v => ({ width, state: 'detail', id: v.id })));
        }
        if (!uiOnly && [390, 1280].includes(width)) {
          const pending = page.waitForEvent('download');
          await dialog.getByRole('button', { name: '일정 파일 받기 (.ics)', exact: true }).click();
          const download = await pending;
          assert.equal(download.suggestedFilename(), event.id + '.ics');
          const file = path.join(evidence, 'downloads', width + '-' + event.id + '.ics');
          await download.saveAs(file);
          assert.equal(await download.failure(), null);
          checkDownload(file, event);
          result.downloads.push({ width, id: event.id, path: 'downloads/' + width + '-' + event.id + '.ics', matchedBrief: true });
        }
        await dialog.getByRole('button', { name: '닫기', exact: true }).click();
        assert.equal(await opener.evaluate(el => document.activeElement === el), true, 'close returns focus to the opening button');
      }
      // Start over, then reach every action through real Tab/Enter key events only.
      await page.reload();
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '행사 목록으로 바로 가기');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '전체');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '워크숍');
      await page.keyboard.press('Enter');
      assert.deepEqual(await rows.locator('h3').allTextContents(), expected.filter(e => e.type === '워크숍').map(e => e.title));
      await page.keyboard.press('Tab');
      await page.keyboard.press('Tab');
      const keyboardOpener = await page.evaluate(() => document.activeElement.getAttribute('aria-label'));
      assert.equal(keyboardOpener, '함께 만드는 웹페이지 상세 보기');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '닫기');
      await page.keyboard.press('Shift+Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '일정 파일 받기 (.ics)');
      if (!uiOnly) {
        const pending = page.waitForEvent('download');
        await page.keyboard.press('Enter');
        const download = await pending;
        const file = path.join(evidence, 'downloads', width + '-keyboard-e2.ics');
        await download.saveAs(file);
        checkDownload(file, expected.find(e => e.id === 'e2'));
      }
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), '닫기');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), keyboardOpener);
      await page.keyboard.press('Enter');
      await page.keyboard.press('Escape');
      assert.equal(await page.getByRole('dialog').count(), 0);
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-label')), keyboardOpener);
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      await assertNoOverflow(page);
      await page.keyboard.press('Enter');
      await assertNoOverflow(page);
      assert.equal(await page.getByRole('dialog').isVisible(), true);
      await page.keyboard.press('Escape');
      result.widths.push({ width, initialCount: 6, filters: 'pass', allDetailFields: 'pass', keyboardAndFocus: 'pass', overflow: 'none', textResize200Percent: 'list and detail pass' });
      await context.close();
    }
    assert.deepEqual(result.externalRequests, []);
    assert.deepEqual(result.consoleErrors, []);
    assert.deepEqual(result.axeViolations, []);
    result.status = uiOnly ? 'UI_PASS' : 'PASS';
    result.units = uiOnly ? 'separate prior run' : '12 passed; zero skipped';
    result.browser = browser.version();
    fs.writeFileSync(path.join(evidence, uiOnly ? 'ui-results.json' : 'verification.json'), JSON.stringify(result, null, 2) + '\n');
    console.log('PASS: ' + result.widths.length + ' widths; all brief events/filters/detail values; keyboard focus; zero overflow, axe violations, console errors, external requests' + (uiOnly ? '' : '; actual ICS downloads match Korea time'));
  } finally { if (browser) await browser.close(); await new Promise(resolve => server.close(resolve)); }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
