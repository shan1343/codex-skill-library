(function (root) {
  'use strict';
  const events = [
    { id: 'e1', title: '새 학기 활동 설명회', type: '모임', start: '2026-11-02 18:00', end: '2026-11-02 19:00', location: '학생회관 가상 세미나실 A', description: '이번 학기에 함께할 활동을 살펴보고 관심 있는 주제를 이야기하는 합성 행사입니다.' },
    { id: 'e2', title: '함께 만드는 웹페이지', type: '워크숍', start: '2026-11-04 19:00', end: '2026-11-04 21:00', location: '온라인 실습실', description: '작은 웹페이지를 함께 만들어 보는 합성 실습입니다. 개인 노트북으로 참여하는 상황을 가정했습니다.' },
    { id: 'e3', title: '작은 프로젝트 발표', type: '발표', start: '2026-11-06 17:30', end: '2026-11-06 19:00', location: '가상 발표실 B', description: '작은 제작 결과와 시도하며 배운 점을 서로 소개하는 합성 발표 행사입니다.' },
    { id: 'e4', title: '주말 산책 모임', type: '모임', start: '2026-11-07 10:00', end: '2026-11-07 11:30', location: '가상 중앙광장', description: '함께 천천히 걸으며 관심사를 나누는 합성 모임입니다. 실제 집결 장소나 모집 안내가 아닙니다.' },
    { id: 'e5', title: '화면과 키보드 점검', type: '워크숍', start: '2026-11-11 19:00', end: '2026-11-11 20:30', location: '온라인 실습실', description: '작은 화면과 키보드로 웹페이지를 이용하며 접근성을 살펴보는 합성 실습입니다.' },
    { id: 'e6', title: '제작 경험 나누기', type: '발표', start: '2026-11-13 18:00', end: '2026-11-13 19:30', location: '가상 발표실 B', description: '제작 과정에서 내린 결정과 아쉬웠던 점을 나누는 합성 발표 행사입니다.' }
  ];
  events.forEach(Object.freeze);
  Object.freeze(events);

  function selectEvents(type = '전체') {
    return events.filter(event => type === '전체' || event.type === type);
  }

  function escapeText(text) {
    return text.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
  }

  function foldLine(line) {
    const encoder = new TextEncoder();
    let result = '', length = 0;
    for (const char of line) {
      const bytes = encoder.encode(char).length;
      if (length + bytes > 75) { result += '\r\n '; length = 1; }
      result += char;
      length += bytes;
    }
    return result;
  }

  function utcTime(value) {
    return new Date(value.replace(' ', 'T') + ':00+09:00').toISOString().replace(/[-:]/g, '').replace(/\.000Z$/, 'Z');
  }

  function toIcs(event) {
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Club Events Example//KO', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT', 'UID:' + event.id + '@club-events.example.invalid', 'DTSTAMP:20261025T000000Z',
      'DTSTART:' + utcTime(event.start), 'DTEND:' + utcTime(event.end),
      'SUMMARY:' + escapeText(event.title), 'LOCATION:' + escapeText(event.location),
      'DESCRIPTION:' + escapeText('합성 자료 · 직접 제작 사례. ' + event.description),
      'END:VEVENT', 'END:VCALENDAR'
    ].map(foldLine).join('\r\n') + '\r\n';
  }

  const api = { events, selectEvents, toIcs };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ClubEvents = api;
})(globalThis);
