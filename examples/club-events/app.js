'use strict';
const { events, selectEvents, toIcs } = ClubEvents;
const list = document.querySelector('#event-list');
const dialog = document.querySelector('#event-detail');
const closeButton = document.querySelector('#close-detail');
const downloadStatus = document.querySelector('#download-status');
let selectedEvent;
let opener;
const dayFormat = new Intl.DateTimeFormat('ko-KR', { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'Asia/Seoul' });
const instant = value => new Date(value.replace(' ', 'T') + ':00+09:00');
const displayDate = value => dayFormat.format(instant(value));
const displayFullDate = value => value.slice(0, 4) + '년 ' + displayDate(value) + ' ' + value.slice(11);

function showDetail(event, button) {
  selectedEvent = event;
  opener = button;
  dialog.querySelector('#detail-title').textContent = event.title;
  dialog.querySelector('[data-type]').textContent = event.type;
  dialog.querySelector('[data-location]').textContent = event.location;
  dialog.querySelector('#detail-description').textContent = event.description;
  for (const field of ['start', 'end']) {
    const time = dialog.querySelector('[data-' + field + ']');
    time.dateTime = event[field].replace(' ', 'T') + ':00+09:00';
    time.textContent = displayFullDate(event[field]);
  }
  downloadStatus.textContent = '';
  dialog.showModal();
  closeButton.focus();
}

function render(type = '전체') {
  list.replaceChildren();
  const filtered = selectEvents(type);
  for (const event of filtered) {
    const row = document.createElement('li');
    row.className = 'event-row';
    row.innerHTML = '<div class="event-date"><span>11월</span><strong>' + event.start.slice(8, 10) + '</strong></div><div class="event-info"><p class="event-type">' + event.type + '</p><h3>' + event.title + '</h3><p class="event-time">' + displayDate(event.start) + ' · ' + event.start.slice(11) + '–' + event.end.slice(11) + '</p><p class="event-location">' + event.location + '</p></div><button type="button" class="open-detail">상세 보기 <span aria-hidden="true">↗</span></button>';
    const button = row.querySelector('button');
    button.setAttribute('aria-label', event.title + ' 상세 보기');
    button.addEventListener('click', () => showDetail(event, button));
    list.append(row);
  }
  document.querySelector('#result-count').textContent = type + ' · ' + filtered.length + '개 행사';
  document.querySelector('#empty-state').hidden = filtered.length !== 0;
  document.querySelectorAll('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === type)));
}

document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => render(button.dataset.filter)));
closeButton.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => opener?.focus());
dialog.addEventListener('keydown', event => {
  if (event.key !== 'Tab') return;
  const last = document.querySelector('#download-calendar');
  if (event.shiftKey && document.activeElement === closeButton) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); closeButton.focus(); }
});
document.querySelector('#download-calendar').addEventListener('click', () => {
  try {
    const url = URL.createObjectURL(new Blob([toIcs(selectedEvent)], { type: 'text/calendar;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = selectedEvent.id + '.ics';
    link.hidden = true;
    dialog.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    downloadStatus.textContent = '파일 다운로드를 시작했습니다. 캘린더 앱에서 파일을 가져와 주세요.';
  } catch {
    downloadStatus.textContent = '일정 파일을 만들지 못했습니다. 창을 닫고 다시 시도해 주세요.';
  }
});
render();
