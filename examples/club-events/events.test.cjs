const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { events, selectEvents, toIcs } = require('./events.js');

// Expectations come from the pre-implementation brief, never from application data.
const expected = fs.readFileSync(path.join(__dirname, 'BRIEF.md'), 'utf8')
  .split(/\r?\n/).filter(line => /^\| e\d \|/.test(line)).map(line => {
    const [id, title, type, start, end, location] = line.split('|').slice(1, -1).map(v => v.trim());
    return { id, title, type, start, end, location };
  });

test('all six displayed event fields match the fixed brief', () => {
  assert.equal(expected.length, 6);
  assert.deepEqual(events.map(({ id, title, type, start, end, location }) =>
    ({ id, title, type, start, end, location })), expected);
});

for (const type of ['모임', '워크숍', '발표']) {
  test(`${type} returns only its two brief events`, () => {
    assert.deepEqual(selectEvents(type).map(e => e.id), expected.filter(e => e.type === type).map(e => e.id));
    assert.equal(selectEvents(type).length, 2);
  });
}

test('changing filters then returning to all preserves the six original events', () => {
  selectEvents('워크숍');
  selectEvents('모임');
  selectEvents('발표');
  assert.deepEqual(selectEvents('전체').map(e => e.id), expected.map(e => e.id));
  assert.equal(selectEvents('없는 유형').length, 0);
});

for (const expectedEvent of expected) {
  test(`calendar ${expectedEvent.id} preserves brief title/location and Korea-time instants`, () => {
    const actualEvent = events.find(e => e.id === expectedEvent.id);
    const text = toIcs(actualEvent).replace(/\r\n[ \t]/g, '');
    assert.ok(text.includes('\r\nSUMMARY:' + expectedEvent.title + '\r\n'));
    assert.ok(text.includes('\r\nLOCATION:' + expectedEvent.location + '\r\n'));
    for (const [property, field] of [['DTSTART', 'start'], ['DTEND', 'end']]) {
      const iso = new Date(expectedEvent[field].replace(' ', 'T') + ':00+09:00').toISOString();
      const expectedUtc = iso.replace(/[-:]/g, '').replace(/\.000Z$/, 'Z');
      assert.ok(text.includes('\r\n' + property + ':' + expectedUtc + '\r\n'));
    }
  });
}

test('calendar preserves escaped text and UTF-8 line folding', () => {
  const title = '테스트,세미콜론;역슬래시\\줄바꿈\n' + '긴한글'.repeat(40);
  const text = toIcs({ ...events[0], title });
  assert.ok(text.endsWith('\r\n'));
  for (const line of text.split('\r\n')) assert.ok(Buffer.byteLength(line, 'utf8') <= 75);
  const unfolded = text.replace(/\r\n[ \t]/g, '');
  assert.ok(unfolded.includes('SUMMARY:테스트\\,세미콜론\\;역슬래시\\\\줄바꿈\\n' + '긴한글'.repeat(40)));
  assert.equal(unfolded.includes('\uFFFD'), false, 'folding must not split UTF-8 characters');
});
