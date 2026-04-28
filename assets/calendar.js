// Events & Calendar for MQ Thai Society
// Note: Macquarie University academic dates below are example/placeholder —
// committee members should verify & update each semester from students.mq.edu.au.

(function () {
  'use strict';

  // ---------- Event data (YYYY-MM-DD, end is inclusive) ----------
  // category: 'society' | 'academic' | 'cultural' | 'internal'
  const EVENTS = [
    // --- Session 1, 2026 ---
    { id: 's1-start', title: 'Session 1 classes start', start: '2026-02-23', category: 'academic',
      location: 'Macquarie University', description: 'First day of Session 1 classes at Macquarie University.' },
    { id: 'O-week', title: 'Session 1 Orientation Day', start: '2026-02-20', category: 'society',
      location: 'Macquarie University', description: 'First Orientation Day of Session 1/2026.' },
    { id: 'O-week', title: 'Session 1 Orientation Day', start: '2026-02-23', category: 'society',
      location: 'Macquarie University', description: 'Second Orientation Day of Session 1/2026.' },
    { id: 'O-week', title: 'Session 1 Orientation Day', start: '2026-02-24', category: 'society',
      location: 'Macquarie University', description: 'Third Orientation Day of Session 1/2026.' },
    { id: 'SRC', title: 'SRC Calture Fest', start: '2026-03-18', category: 'society',
      location: 'Macquarie University 1CC', description: 'SRC Cultural Festival for an afternoon full of cultural games, traditional food, exciting performances, and special gifts.' },
    { id: 'welcome', title: 'Welcome Night 2026', start: '2026-03-04', time: '6:30 PM', category: 'society',
      location: 'Ainsworth Building, MUSE', description: 'Our flagship kick-off event! Thai food, music, icebreaker games and a warm welcome to old and new members. Free for members.' },
    { id: 'TSA1', title: 'TSA Meet&Great', start: '2026-03-19', category: 'society',
      location: '38 College St', description: 'First TSA(MQ,UTS,UNSW,USYD) Event.' },
    { id: 'tt-1', title: 'Thai Thursday Movie Night', start: '2026-04-30', time: '17:30 PM', category: 'society',
      location: '23Wally\'s Walk T1 Lecture', description: 'First Thai Movies Night.' },
    { id: 's1-census', title: 'Session 1 census date', start: '2026-03-31', category: 'academic',
      location: 'Macquarie University', description: 'Last day to withdraw from units without financial penalty.' },
    { id: 's1-recess', title: 'Session 1 mid-session break', start: '2026-04-06', end: '2026-04-17', category: 'academic',
      location: 'Macquarie University', description: 'Two-week mid-session recess.' },
    { id: 'songkran', title: 'Songkran Water Festival', start: '2026-04-13', end: '2026-04-15', category: 'cultural',
      location: 'Thailand', description: 'Thai New Year — the festival of water. MQ Thai Society will host a celebration event (TBA). สวัสดีปีใหม่!' },
    { id: 's1-resume', title: 'Session 1 classes resume', start: '2026-04-20', category: 'academic',
      location: 'Macquarie University', description: 'Classes resume after mid-session break.' },
    { id: 'TSA2', title: 'Career Fair', start: '2026-05-19', category: 'society',
      location: 'Macquarie City Campus', description: 'Exciting afternoon of career booths, panel talks, networking opportunities, and insights from Thai-Australian professionals across industries.' },
    { id: 'tt-2', title: 'Thai Thursday Late Night Thai Food Run', start: '2026-05-28', time: '17:30 PM', category: 'society',
      location: 'Nua Lao Thai Kitchen', description: 'Go out and eating thai food with other thai member.' },
    { id: 's1-end', title: 'Session 1 classes end', start: '2026-06-05', category: 'academic',
      location: 'Macquarie University', description: 'Last day of Session 1 classes.' },
    { id: 's1-exams', title: 'Session 1 exam period', start: '2026-06-8', end: '2026-06-26', category: 'academic',
      location: 'Macquarie University', description: 'Final exam period. Good luck!' },

    // --- Session 2, 2026 ---
    { id: 's2-start', title: 'Session 2 classes start', start: '2026-07-27', category: 'academic',
      location: 'Macquarie University', description: 'First day of Session 2 classes.' },
    { id: 'O-week', title: 'Session 2 Orientation Day', start: '2026-07-24', category: 'society',
      location: 'Macquarie University', description: 'First Orientation Day of Session 2/2026.' },
    { id: 'O-week', title: 'Session 2 Orientation Day', start: '2026-07-27', category: 'society',
      location: 'Macquarie University', description: 'Second Orientation Day of Session 2/2026.' },
    { id: 'O-week', title: 'Session 2 Orientation Day', start: '2026-07-28', category: 'society',
      location: 'Macquarie University', description: 'Third Orientation Day of Session 2/2026.' },
    { id: 'welcome2', title: 'Session 2 Welcome Night', start: '2026-08-07', time: '6:30 PM', category: 'society',
      location: 'Ainsworth Building, MUSE', description: 'Mid-year welcome for new and returning members.' },
    { id: 'tt-s2-1', title: 'Thai Thursday', start: '2026-08-27', time: '12:30 PM', category: 'society',
      location: 'Wally\'s Walk Lawn', description: 'Weekly lunch meet-up.' },
    { id: 's2-census', title: 'Session 2 census date', start: '2026-08-31', category: 'academic',
      location: 'Macquarie University', description: 'Last day to withdraw from Session 2 units without financial penalty.' },
    { id: 'loy-pre', title: 'Loy Krathong prep workshop', start: '2026-09-12', time: '2:00 PM', category: 'society',
      location: 'MQ Campus Hub', description: 'Make your own krathong ahead of the festival. Materials provided.' },
    { id: 's2-recess', title: 'Session 2 mid-session break', start: '2026-09-21', end: '2026-10-02', category: 'academic',
      location: 'Macquarie University', description: 'Two-week mid-session recess.' },
    { id: 'consulate', title: 'Consulate-General cultural showcase', start: '2026-10-10', time: '4:00 PM', category: 'society',
      location: 'Royal Thai Consulate-General, Sydney', description: 'Supported by the Royal Thai Consulate-General, Sydney. Joint event with TSA NSW.' },
    { id: 's2-resume', title: 'Session 2 classes resume', start: '2026-10-05', category: 'academic',
      location: 'Macquarie University', description: 'Classes resume after mid-session break.' },
    { id: 'loy', title: 'Loy Krathong Night', start: '2026-10-24', time: '6:30 PM', category: 'cultural',
      location: 'Lake Parramatta (tbc)', description: 'Floating krathongs on the lake, Thai food and traditional music under the full moon. Our most magical event of the year.' },
    { id: 'tt-s2-2', title: 'Thai Thursday', start: '2026-10-29', time: '12:30 PM', category: 'society',
      location: 'Wally\'s Walk Lawn', description: 'Weekly lunch meet-up.' },
    { id: 's2-end', title: 'Session 2 classes end', start: '2026-11-06', category: 'academic',
      location: 'Macquarie University', description: 'Last day of Session 2 classes.' },
    { id: 's2-exams', title: 'Session 2 exam period', start: '2026-11-16', end: '2026-11-27', category: 'academic',
      location: 'Macquarie University', description: 'Final exam period. Good luck!' },
    { id: 'endofyear', title: 'End-of-Year Thai Dinner', start: '2026-12-05', time: '6:30 PM', category: 'society',
      location: 'Chatswood (TBA)', description: 'Close the year with a big Thai feast. Farewell to graduating members.' },
  ];

  // ---------- Helpers ----------
  const CAT_LABEL = {
    society: 'Society event',
    academic: 'University date',
    cultural: 'Cultural celebration',
    internal: 'Member / Sponsor',
  };
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const DOW_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const DOW_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  function parseDate(s) {
    // Treat as local date to avoid TZ drift
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function ymd(d) {
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  }
  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function addDays(d, n) {
    const x = new Date(d); x.setDate(x.getDate() + n); return x;
  }
  function eventOnDate(ev, date) {
    const s = parseDate(ev.start);
    const e = ev.end ? parseDate(ev.end) : s;
    return date >= new Date(s.getFullYear(),s.getMonth(),s.getDate()) && date <= new Date(e.getFullYear(),e.getMonth(),e.getDate());
  }
  function formatEventDate(ev) {
    const s = parseDate(ev.start);
    const sstr = `${DOW_FULL[s.getDay()]}, ${s.getDate()} ${MONTHS[s.getMonth()]} ${s.getFullYear()}`;
    if (!ev.end || ev.end === ev.start) return ev.time ? `${sstr} · ${ev.time}` : sstr;
    const e = parseDate(ev.end);
    return `${s.getDate()} ${MONTHS[s.getMonth()]} – ${e.getDate()} ${MONTHS[e.getMonth()]} ${e.getFullYear()}`;
  }
  function gCalLink(ev) {
    // Generates a Google Calendar "add event" link
    const fmt = (d) => d.getFullYear().toString() + String(d.getMonth()+1).padStart(2,'0') + String(d.getDate()).padStart(2,'0');
    const s = parseDate(ev.start);
    const e = ev.end ? addDays(parseDate(ev.end), 1) : addDays(s, 1);
    const dates = `${fmt(s)}/${fmt(e)}`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: ev.title,
      dates,
      details: ev.description || '',
      location: ev.location || '',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  // ---------- State ----------
  // Today pinned at 2026-04-20 — app demo reference; real browser uses Date()
  const today = new Date();
  const state = {
    viewMonth: today.getMonth(),
    viewYear: today.getFullYear(),
    view: 'month',
    filters: { society: true, academic: true, cultural: true, internal: true },
  };

  // ---------- Render functions ----------
  const calTitle = document.getElementById('cal-title');
  const calBody = document.getElementById('cal-body');
  const agendaList = document.getElementById('agenda-list');
  const monthView = document.getElementById('month-view');
  const agendaView = document.getElementById('agenda-view');

  function filteredEvents() {
    return EVENTS.filter((e) => state.filters[e.category]);
  }

  function renderMonth() {
    const y = state.viewYear, m = state.viewMonth;
    calTitle.textContent = `${MONTHS[m]} ${y}`;

    // Build 6-row calendar grid
    const first = new Date(y, m, 1);
    const startDay = first.getDay(); // 0 = Sun
    const gridStart = addDays(first, -startDay);
    const cells = [];
    for (let i = 0; i < 42; i++) {
      const cellDate = addDays(gridStart, i);
      const isOther = cellDate.getMonth() !== m;
      const isToday = sameDay(cellDate, today);
      const evs = filteredEvents().filter((ev) => eventOnDate(ev, cellDate));
      cells.push({ date: cellDate, isOther, isToday, events: evs });
    }

    calBody.innerHTML = cells.map((c) => {
      const eventsHtml = c.events.slice(0, 3).map((ev) =>
        `<div class="cal-event ${ev.category}" data-event-id="${ev.id}">${escapeHtml(ev.title)}</div>`
      ).join('');
      const more = c.events.length > 3 ? `<div class="cal-more" data-date="${ymd(c.date)}">+${c.events.length - 3} more</div>` : '';
      return `
        <div class="cal-cell ${c.isOther ? 'other-month' : ''} ${c.isToday ? 'today' : ''}">
          <span class="cal-day">${c.date.getDate()}</span>
          ${eventsHtml}${more}
        </div>`;
    }).join('');

    // Bind event clicks
    calBody.querySelectorAll('.cal-event').forEach((el) => {
      el.addEventListener('click', () => openModal(el.dataset.eventId));
    });
    calBody.querySelectorAll('.cal-more').forEach((el) => {
      el.addEventListener('click', () => openDayList(el.dataset.date));
    });
  }

  function renderAgenda() {
    const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const upcoming = filteredEvents()
      .filter((ev) => {
        const end = parseDate(ev.end || ev.start);
        return end >= now;
      })
      .sort((a, b) => parseDate(a.start) - parseDate(b.start))
      .slice(0, 40);

    if (upcoming.length === 0) {
      agendaList.innerHTML = `<p class="muted">No upcoming events match your filters. Adjust filters on the left.</p>`;
      return;
    }

    agendaList.innerHTML = upcoming.map((ev) => {
      const s = parseDate(ev.start);
      return `
        <div class="agenda-row" data-event-id="${ev.id}">
          <div class="agenda-cat ${ev.category}"></div>
          <div class="agenda-date">
            <div class="d">${s.getDate()}</div>
            <div class="m">${MONTHS[s.getMonth()].slice(0,3)}</div>
          </div>
          <div class="agenda-body">
            <h4>${escapeHtml(ev.title)}</h4>
            <div class="meta">${formatEventDate(ev)}${ev.location ? ' · ' + escapeHtml(ev.location) : ''}</div>
          </div>
          <div>
            <span class="badge badge-${ev.category === 'society' ? 'red' : ev.category === 'academic' ? 'blue' : ev.category === 'cultural' ? 'gold' : ''}">${CAT_LABEL[ev.category]}</span>
          </div>
        </div>
      `;
    }).join('');

    agendaList.querySelectorAll('.agenda-row').forEach((el) => {
      el.addEventListener('click', () => openModal(el.dataset.eventId));
    });
  }

  function renderWeekStrip() {
    const strip = document.getElementById('week-strip');
    if (!strip) return;
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const end = addDays(start, 7);
    const list = filteredEvents().filter((ev) => {
      const s = parseDate(ev.start);
      return s >= start && s < end;
    }).sort((a,b) => parseDate(a.start) - parseDate(b.start));

    if (list.length === 0) {
      strip.innerHTML = `<div class="week-card"><div class="dow">This week</div><div class="title">Quiet week</div><div class="meta">Nothing scheduled — check back soon.</div></div>`;
      return;
    }

    strip.innerHTML = list.slice(0, 5).map((ev) => {
      const s = parseDate(ev.start);
      return `
        <div class="week-card" data-event-id="${ev.id}" style="cursor:pointer">
          <div class="dow">${DOW_SHORT[s.getDay()]} · ${s.getDate()} ${MONTHS[s.getMonth()].slice(0,3)}</div>
          <div class="title">${escapeHtml(ev.title)}</div>
          <div class="meta">${ev.time || ev.location || CAT_LABEL[ev.category]}</div>
        </div>`;
    }).join('');

    strip.querySelectorAll('.week-card').forEach((el) => {
      el.addEventListener('click', () => openModal(el.dataset.eventId));
    });
  }

  function renderNextUniDate() {
    const banner = document.getElementById('next-uni-banner');
    if (!banner) return;
    const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const next = EVENTS
      .filter((e) => e.category === 'academic')
      .map((e) => ({ ev: e, d: parseDate(e.start) }))
      .filter((x) => x.d >= now)
      .sort((a, b) => a.d - b.d)[0];
    if (!next) {
      banner.innerHTML = `<div><h4>No upcoming academic dates</h4><p>Check back next semester.</p></div>`;
      return;
    }
    const days = Math.round((next.d - now) / 86400000);
    const dayTxt = days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : `In ${days} days`;
    banner.innerHTML = `
      <div>
        <h4>Next major uni date · ${escapeHtml(next.ev.title)}</h4>
        <p>${formatEventDate(next.ev)}</p>
      </div>
      <span class="pill">${dayTxt}</span>
    `;
    banner.style.cursor = 'pointer';
    banner.addEventListener('click', () => openModal(next.ev.id));
  }

  // ---------- Modal ----------
  const modal = document.getElementById('event-modal');
  const modalContent = document.getElementById('modal-content');
  function openModal(id) {
    const ev = EVENTS.find((x) => x.id === id);
    if (!ev) return;
    modalContent.innerHTML = `
      <button class="close" data-close aria-label="Close">✕</button>
      <span class="badge badge-${ev.category === 'society' ? 'red' : ev.category === 'academic' ? 'blue' : ev.category === 'cultural' ? 'gold' : ''}" style="margin-bottom:10px">${CAT_LABEL[ev.category]}</span>
      <h3>${escapeHtml(ev.title)}</h3>
      <div class="meta-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        <span>${formatEventDate(ev)}</span>
      </div>
      ${ev.location ? `<div class="meta-row">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-7.58 8-13a8 8 0 1 0-16 0c0 5.42 8 13 8 13z"/><circle cx="12" cy="9" r="3"/></svg>
        <span>${escapeHtml(ev.location)}</span>
      </div>` : ''}
      <p style="margin-top:12px">${escapeHtml(ev.description || '')}</p>
      <div class="actions">
        <a href="${gCalLink(ev)}" target="_blank" rel="noopener" class="btn btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
          Add to Google Calendar
        </a>
        ${ev.category === 'society' || ev.category === 'cultural' ? `<a href="https://instagram.com/mqthaisociety" target="_blank" rel="noopener" class="btn btn-secondary">See on Instagram</a>` : ''}
      </div>
    `;
    modal.classList.add('open');
    modalContent.querySelector('[data-close]').addEventListener('click', closeModal);
  }
  function closeModal() { modal.classList.remove('open'); }
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }

  function openDayList(dateStr) {
    const date = parseDate(dateStr);
    const evs = filteredEvents().filter((ev) => eventOnDate(ev, date));
    if (evs.length === 0) return;
    // Show first event — simple behaviour
    openModal(evs[0].id);
  }

  // ---------- Controls ----------
  function bind() {
    const prev = document.getElementById('cal-prev');
    const next = document.getElementById('cal-next');
    const todayBtn = document.getElementById('cal-today');
    if (prev) prev.addEventListener('click', () => {
      state.viewMonth--; if (state.viewMonth < 0) { state.viewMonth = 11; state.viewYear--; }
      renderMonth();
    });
    if (next) next.addEventListener('click', () => {
      state.viewMonth++; if (state.viewMonth > 11) { state.viewMonth = 0; state.viewYear++; }
      renderMonth();
    });
    if (todayBtn) todayBtn.addEventListener('click', () => {
      state.viewMonth = today.getMonth(); state.viewYear = today.getFullYear();
      renderMonth();
    });

    document.querySelectorAll('.view-toggle button').forEach((b) => {
      b.addEventListener('click', () => {
        document.querySelectorAll('.view-toggle button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        state.view = b.dataset.view;
        monthView.style.display = state.view === 'month' ? '' : 'none';
        agendaView.style.display = state.view === 'agenda' ? '' : 'none';
        if (state.view === 'agenda') renderAgenda();
      });
    });

    document.querySelectorAll('.cal-filter input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.filters[cb.dataset.cat] = cb.checked;
        renderMonth();
        renderAgenda();
        renderWeekStrip();
      });
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  // Init
  if (calBody) {
    bind();
    renderMonth();
    renderAgenda();
    renderWeekStrip();
    renderNextUniDate();
  }
})();
