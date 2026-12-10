/* ===========================================================
   مصاريفي — personal expense tracker
   Data lives in this browser only (localStorage). No server.
   =========================================================== */
(function () {
  'use strict';

  var STORE_KEY = 'masareefy.v1';
  var LAST_CAT_KEY = 'masareefy.lastcat';

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4V14h-5v6.5h-4A1.5 1.5 0 0 1 4 19v-8.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    food: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 3v7a2.5 2.5 0 0 0 5 0V3M8.5 10v11M17 3c-1.6 1.3-2.3 3.2-2.3 5.3 0 1.5.8 2.4 2.3 2.4V21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="13" rx="3" stroke="currentColor" stroke-width="1.8"/><path d="M4 11h16M7.5 17v2M16.5 17v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="8" cy="13.5" r="1" fill="currentColor"/><circle cx="16" cy="13.5" r="1" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H5.5A1.5 1.5 0 0 1 4 15.5v-10ZM20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h4.5a1.5 1.5 0 0 0 1.5-1.5v-10Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none"><rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 8h11v6.5A4.5 4.5 0 0 1 11.5 19h-2A4.5 4.5 0 0 1 5 14.5V8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16 9.5h1.8a2.2 2.2 0 0 1 0 4.4H16M5 21h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none"><path d="M20 4 4 10.5l6 2.5 2.5 6L20 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none"><path d="M11.6 3.6H5.2A1.6 1.6 0 0 0 3.6 5.2v6.4c0 .4.2.8.5 1.1l8 8a1.6 1.6 0 0 0 2.3 0l5.5-5.5a1.6 1.6 0 0 0 0-2.3l-8-8a1.6 1.6 0 0 0-1.3-.3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none"><path d="M3 4h2l2.2 10.4a2 2 0 0 0 2 1.6h7.3a2 2 0 0 0 2-1.6L20 7H6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="9" width="17" height="11.5" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 13.5h17M12 9v11.5M12 9S10.5 4 8 4a2.2 2.2 0 0 0 0 5h4Zm0 0s1.5-5 4-5a2.2 2.2 0 0 1 0 5h-4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 4a4.5 4.5 0 0 0-4 6.6L4 17l3 3 6.4-6.5A4.5 4.5 0 0 0 19.9 9l-2.8 2.8-2.4-2.4L17.5 6.6A4.5 4.5 0 0 0 14.5 4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    book2: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 4.5h11A2.5 2.5 0 0 1 18.5 7v13H7.5A2.5 2.5 0 0 1 5 17.5v-13Z" stroke="currentColor" stroke-width="1.7"/><path d="M8.5 8.5h6M8.5 12h6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    gym: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 9v6M20 9v6M7 7v10M17 7v10M7 12h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  var PALETTE = ['#60a5fa', '#f59e0b', '#34d399', '#a78bfa', '#38bdf8', '#f472b6', '#f87171', '#fbbf24', '#94a3b8', '#22d3ee', '#c084fc', '#fb923c'];

  var DEFAULT_CATEGORIES = [
    { id: 'housing',   name: 'سكن',            color: '#60a5fa', icon: 'home'  },
    { id: 'food',      name: 'أكل',            color: '#f59e0b', icon: 'food'  },
    { id: 'transport', name: 'مواصلات',         color: '#34d399', icon: 'bus'   },
    { id: 'study',     name: 'دراسة',           color: '#a78bfa', icon: 'book'  },
    { id: 'phone',     name: 'موبايل ونت',       color: '#38bdf8', icon: 'phone' },
    { id: 'outing',    name: 'خروجات',          color: '#f472b6', icon: 'cup'   },
    { id: 'health',    name: 'صحة',             color: '#f87171', icon: 'heart' },
    { id: 'home',      name: 'تحويلات للبيت',    color: '#fbbf24', icon: 'send'  },
    { id: 'other',     name: 'تانية',           color: '#94a3b8', icon: 'tag'   }
  ];

  var MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var DAYS_AR = ['الأحد', 'الاتنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  /* ---------------- state ---------------- */

  var state = loadState();
  var TABS = ['add', 'log', 'analysis', 'debts'];
  var ui = {
    tab: 'add',
    logMonth: monthKey(todayISO()),
    analysisMonth: monthKey(todayISO()),
    search: '',
    selectedCat: null,
    editingId: null
  };

  function loadState() {
    var data = { version: 1, expenses: [], categories: [], debts: [], createdAt: new Date().toISOString() };
    var raw = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { raw = null; }
    if (raw) {
      try {
        var p = JSON.parse(raw);
        if (p && Array.isArray(p.expenses)) {
          data.expenses = p.expenses.filter(function (e) {
            return e && typeof e.amount === 'number' && isFinite(e.amount) && typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date);
          }).map(function (e) {
            return {
              id: e.id || uid(),
              amount: Math.round(e.amount * 100) / 100,
              category: String(e.category || 'تانية'),
              date: e.date,
              note: String(e.note || ''),
              createdAt: e.createdAt || 0
            };
          });
          if (Array.isArray(p.categories)) data.categories = p.categories.filter(function (c) { return c && c.name; });
          if (Array.isArray(p.debts)) {
            data.debts = p.debts.filter(function (d) {
              return d && typeof d.amount === 'number' && isFinite(d.amount) && d.person;
            }).map(function (d) {
              return {
                id: d.id || uid(),
                person: String(d.person).trim(),
                amount: Math.round(d.amount * 100) / 100,
                date: /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : todayISO(),
                note: String(d.note || ''),
                createdAt: d.createdAt || 0,
                payments: (Array.isArray(d.payments) ? d.payments : []).filter(function (p) {
                  return p && typeof p.amount === 'number' && isFinite(p.amount);
                }).map(function (p) {
                  return {
                    id: p.id || uid(),
                    amount: Math.round(p.amount * 100) / 100,
                    date: /^\d{4}-\d{2}-\d{2}$/.test(p.date) ? p.date : todayISO(),
                    note: String(p.note || ''),
                    createdAt: p.createdAt || 0
                  };
                })
              };
            });
          }
          if (p.createdAt) data.createdAt = p.createdAt;
        }
      } catch (e) { /* corrupt store: start clean but keep the raw copy */ }
    }
    var have = {};
    data.categories.forEach(function (c) { have[c.name] = true; });
    DEFAULT_CATEGORIES.forEach(function (c) {
      if (!have[c.name]) { data.categories.push({ id: c.id, name: c.name, color: c.color, icon: c.icon, custom: false }); }
    });
    data.expenses.forEach(function (e) {
      if (!data.categories.some(function (c) { return c.name === e.category; })) {
        data.categories.push({ id: uid(), name: e.category, color: PALETTE[data.categories.length % PALETTE.length], icon: 'tag', custom: true });
      }
    });
    return data;
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      toast('المتصفح مش قادر يحفظ البيانات. جرّب تصدّر نسخة احتياطية.', true);
      return false;
    }
  }

  /* ---------------- helpers ---------------- */

  function uid() {
    return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function isoAddDays(iso, days) {
    var p = iso.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    d.setDate(d.getDate() + days);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function monthKey(iso) { return iso.slice(0, 7); }

  function shiftMonth(key, delta) {
    var p = key.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1 + delta, 1);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1);
  }

  function monthLabel(key) {
    var p = key.split('-');
    return MONTHS_AR[Number(p[1]) - 1] + ' ' + p[0];
  }

  function daysInMonth(key) {
    var p = key.split('-');
    return new Date(Number(p[0]), Number(p[1]), 0).getDate();
  }

  function dateLabel(iso) {
    var p = iso.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var label = DAYS_AR[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_AR[d.getMonth()];
    if (iso === todayISO()) label = 'النهارده · ' + label;
    else if (iso === isoAddDays(todayISO(), -1)) label = 'امبارح · ' + label;
    return label;
  }

  function fmtMoney(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(v);
  }

  function fmtMoneyUnit(n) { return fmtMoney(n) + ' ج.م'; }

  /* keep digits, signs and % in one LTR island so RTL text doesn't reorder them */
  function num(x) { return '<bdi dir="ltr">' + x + '</bdi>'; }
  function moneyHTML(n) { return num(fmtMoney(n)) + ' ج.م'; }
  function pctHTML(v) { return num(v + '%'); }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function hexToRgba(hex, alpha) {
    var h = String(hex || '#94a3b8').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var num = parseInt(h, 16);
    if (isNaN(num)) return 'rgba(148,163,184,' + alpha + ')';
    return 'rgba(' + ((num >> 16) & 255) + ',' + ((num >> 8) & 255) + ',' + (num & 255) + ',' + alpha + ')';
  }

  function getCat(name) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].name === name) return state.categories[i];
    }
    return { name: name, color: '#94a3b8', icon: 'tag', custom: true };
  }

  function iconFor(cat) { return ICONS[cat.icon] || ICONS.tag; }

  function parseAmount(value) {
    if (value == null) return NaN;
    var s = String(value)
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
      .replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); })
      .replace(/٫/g, '.')
      .replace(/,/g, '')
      .replace(/\s/g, '')
      .replace(/[^\d.]/g, '');
    if (!s) return NaN;
    var parts = s.split('.');
    if (parts.length > 2) s = parts[0] + '.' + parts.slice(1).join('');
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function expensesOfMonth(key) {
    return state.expenses.filter(function (e) { return e.date.slice(0, 7) === key; });
  }

  function sum(list) {
    return list.reduce(function (a, e) { return a + e.amount; }, 0);
  }

  function byCategory(list) {
    var map = {};
    list.forEach(function (e) {
      if (!map[e.category]) map[e.category] = 0;
      map[e.category] += e.amount;
    });
    return Object.keys(map).map(function (name) {
      return { name: name, total: Math.round(map[name] * 100) / 100, cat: getCat(name) };
    }).sort(function (a, b) { return b.total - a.total; });
  }

  /* ---------------- toast ---------------- */

  var toastTimer = null;
  function toast(msg, isError) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast show' + (isError ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'toast'; }, isError ? 3800 : 2200);
  }

  /* ---------------- rendering ---------------- */

  var $ = function (id) { return document.getElementById(id); };

  function renderAll() {
    renderTopSub();
    renderCatGrid();
    renderLog();
    renderAnalysis();
    renderDebts();
    renderTodayLine();
    renderDateLine();
    syncQuickDates();
    var saveBtn = $('btnSave');
    if (saveBtn) saveBtn.disabled = !(parseAmount($('amount').value) > 0);
  }

  function renderTopSub() {
    var key = monthKey(todayISO());
    var list = expensesOfMonth(key);
    var el = $('topSub');
    if (!list.length) { el.textContent = 'كل قرش في مكانه'; return; }
    el.textContent = monthLabel(key) + ' · ' + fmtMoneyUnit(sum(list));
  }

  function renderCatGrid() {
    var grid = $('catGrid');
    if (!ui.selectedCat || !state.categories.some(function (c) { return c.name === ui.selectedCat; })) {
      var last = null;
      try { last = localStorage.getItem(LAST_CAT_KEY); } catch (e) { last = null; }
      if (last && state.categories.some(function (c) { return c.name === last; })) ui.selectedCat = last;
      else ui.selectedCat = state.categories[0] ? state.categories[0].name : null;
    }
    grid.innerHTML = state.categories.map(function (c) {
      var on = c.name === ui.selectedCat;
      return '<button type="button" class="cat" role="button" aria-pressed="' + (on ? 'true' : 'false') + '" data-cat="' + escapeHtml(c.name) + '">' +
        '<span class="ico" style="background:' + hexToRgba(c.color, .14) + ';color:' + c.color + '">' + iconFor(c) + '</span>' +
        '<span class="nm">' + escapeHtml(c.name) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderDateLine() {
    var el = $('dateLine');
    if (!el) return;
    var v = $('date').value;
    el.textContent = /^\d{4}-\d{2}-\d{2}$/.test(v) ? dateLabel(v) : '';
  }

  function syncQuickDates() {
    var today = todayISO();
    var cur = $('date').value;
    Array.prototype.forEach.call(document.querySelectorAll('#quickDates button'), function (b) {
      b.setAttribute('aria-pressed', cur === isoAddDays(today, Number(b.getAttribute('data-offset'))) ? 'true' : 'false');
    });
  }

  function renderTodayLine() {
    var today = todayISO();
    var list = state.expenses.filter(function (e) { return e.date === today; });
    var el = $('todayLine');
    if (!list.length) { el.textContent = 'لسه مسجلتش حاجة النهارده'; return; }
    el.textContent = 'النهارده: ' + fmtMoneyUnit(sum(list)) + ' في ' + list.length + ' مصروف';
  }

  function renderLog() {
    var key = ui.logMonth;
    $('logMonthLabel').textContent = monthLabel(key);
    var list = expensesOfMonth(key).slice();
    if (ui.search.trim()) {
      var q = ui.search.trim().toLowerCase();
      list = list.filter(function (e) {
        return (e.note || '').toLowerCase().indexOf(q) >= 0 || e.category.toLowerCase().indexOf(q) >= 0;
      });
    }
    list.sort(function (a, b) {
      if (a.date === b.date) return (b.createdAt || 0) - (a.createdAt || 0);
      return a.date < b.date ? 1 : -1;
    });

    $('logTotal').textContent = fmtMoneyUnit(sum(expensesOfMonth(key)));
    $('logCount').textContent = String(expensesOfMonth(key).length);

    var wrap = $('logList');
    if (!list.length) {
      wrap.innerHTML = '<div class="empty"><span class="big">🧾</span>' +
        (ui.search.trim() ? 'مفيش نتائج للبحث ده.' : 'مفيش مصاريف في الشهر ده.<br>ابدأ من تاب «إضافة».') + '</div>';
      return;
    }

    var groups = [];
    var byDate = {};
    list.forEach(function (e) {
      if (!byDate[e.date]) { byDate[e.date] = []; groups.push(e.date); }
      byDate[e.date].push(e);
    });

    wrap.innerHTML = groups.map(function (date) {
      var items = byDate[date];
      var dayTotal = sum(items);
      return '<div class="day-group">' +
        '<div class="day-head"><span>' + escapeHtml(dateLabel(date)) + '</span><strong>' + moneyHTML(dayTotal) + '</strong></div>' +
        '<div class="items">' + items.map(function (e) {
          var c = getCat(e.category);
          return '<button type="button" class="item" data-edit="' + escapeHtml(e.id) + '">' +
            '<span class="ico" style="background:' + hexToRgba(c.color, .14) + ';color:' + c.color + '">' + iconFor(c) + '</span>' +
            '<span class="txt"><span class="cat-name">' + escapeHtml(e.category) + '</span>' +
            (e.note ? '<span class="note">' + escapeHtml(e.note) + '</span>' : '') + '</span>' +
            '<span class="amt">' + num(fmtMoney(e.amount)) + '</span>' +
            '</button>';
        }).join('') + '</div></div>';
    }).join('');
  }

  function donutSVG(segments, size) {
    var stroke = 20;
    var r = (size - stroke) / 2;
    var c = 2 * Math.PI * r;
    var offset = 0;
    var circles = segments.map(function (s) {
      var len = (s.pct / 100) * c;
      var el = '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + s.color +
        '" stroke-width="' + stroke + '" stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) +
        '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"></circle>';
      offset += len;
      return el;
    }).join('');
    return '<svg class="donut" viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="توزيع المصاريف على الفئات">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="#1d2836" stroke-width="' + stroke + '"></circle>' +
      circles + '</svg>';
  }

  function renderAnalysis() {
    var key = ui.analysisMonth;
    var prevKey = shiftMonth(key, -1);
    $('analysisMonthLabel').textContent = monthLabel(key);

    var list = expensesOfMonth(key);
    var prev = expensesOfMonth(prevKey);
    var body = $('analysisBody');

    if (!list.length) {
      body.innerHTML = '<div class="empty"><span class="big">📊</span>مفيش بيانات في ' + escapeHtml(monthLabel(key)) + '.<br>سجّل مصاريفك وارجع هنا تشوف فلوسك راحت فين.</div>';
      return;
    }

    var total = sum(list);
    var prevTotal = sum(prev);
    var cats = byCategory(list);
    var biggest = cats[0];
    var days = daysInMonth(key);
    var perDay = total / days;
    var maxExpense = list.slice().sort(function (a, b) { return b.amount - a.amount; })[0];

    // month-over-month
    var deltaHtml = '';
    if (prevTotal > 0) {
      var diff = total - prevTotal;
      var pct = Math.round((diff / prevTotal) * 100);
      var cls = diff > 0 ? 'delta-up' : (diff < 0 ? 'delta-down' : 'delta-flat');
      var arrow = diff > 0 ? '▲' : (diff < 0 ? '▼' : '=');
      deltaHtml = '<div class="kpi wide">' +
        '<span class="k-label">مقارنة بـ ' + escapeHtml(monthLabel(prevKey)) + '</span>' +
        '<div class="val ' + cls + '">' + arrow + ' ' + num((diff > 0 ? '+' : '') + fmtMoney(diff)) + ' ج.م ' + num('(' + (pct > 0 ? '+' : '') + pct + '%)') + '</div>' +
        '<div class="sub">الشهر اللي فات: ' + moneyHTML(prevTotal) + '</div>' +
        '</div>';
    } else {
      deltaHtml = '<div class="kpi wide">' +
        '<span class="k-label">مقارنة بـ ' + escapeHtml(monthLabel(prevKey)) + '</span>' +
        '<div class="val delta-flat">مفيش بيانات للشهر اللي فات</div>' +
        '<div class="sub">أول شهر بتسجل فيه</div>' +
        '</div>';
    }

    var segments = cats.map(function (c) {
      return { name: c.name, total: c.total, color: c.cat.color, pct: (c.total / total) * 100 };
    });

    var legend = segments.slice(0, 6).map(function (s) {
      return '<div class="legend-row"><span class="dot" style="background:' + s.color + '"></span>' +
        '<span class="nm">' + escapeHtml(s.name) + '</span><span class="pc">' + pctHTML(Math.round(s.pct)) + '</span></div>';
    }).join('');
    if (segments.length > 6) {
      legend += '<div class="legend-row"><span class="dot" style="background:#2b3746"></span><span class="nm muted">باقي الفئات</span>' +
        '<span class="pc">' + pctHTML(Math.round(segments.slice(6).reduce(function (a, s) { return a + s.pct; }, 0))) + '</span></div>';
    }

    var bars = segments.map(function (s) {
      return '<div class="bar-row">' +
        '<div class="bar-top"><span>' + escapeHtml(s.name) + '</span>' +
        '<span><span class="amt">' + moneyHTML(s.total) + '</span> <span class="pc">' + pctHTML(Math.round(s.pct)) + '</span></span></div>' +
        '<div class="bar"><span style="width:' + Math.max(2, s.pct).toFixed(1) + '%;background:' + s.color + '"></span></div>' +
        '</div>';
    }).join('');

    var top = list.slice().sort(function (a, b) { return b.amount - a.amount; }).slice(0, 5).map(function (e, i) {
      var c = getCat(e.category);
      return '<div class="top-row"><span class="rank">' + (i + 1) + '</span>' +
        '<span class="txt"><span class="cat-name">' + escapeHtml(e.category) + '</span>' +
        (e.note ? ' <span class="muted" style="font-size:11px">· ' + escapeHtml(e.note) + '</span>' : '') +
        '<div class="date">' + escapeHtml(dateLabel(e.date)) + '</div></span>' +
        '<span class="amt">' + moneyHTML(e.amount) + '</span></div>';
    }).join('');

    // per-category change vs previous month
    var prevCats = {};
    byCategory(prev).forEach(function (c) { prevCats[c.name] = c.total; });
    var changes = cats.map(function (c) {
      var before = prevCats[c.name] || 0;
      return { name: c.name, cat: c.cat, now: c.total, before: before, diff: c.total - before };
    }).filter(function (c) { return c.before > 0 || c.now > 0; })
      .sort(function (a, b) { return Math.abs(b.diff) - Math.abs(a.diff); })
      .slice(0, 6);

    var changeRows = changes.map(function (c) {
      var cls = c.diff > 0 ? 'delta-up' : (c.diff < 0 ? 'delta-down' : 'delta-flat');
      var txt;
      if (c.before <= 0) txt = 'جديد الشهر ده: ' + moneyHTML(c.now);
      else if (c.diff === 0) txt = 'زي ما هو';
      else txt = num((c.diff > 0 ? '+' : '') + fmtMoney(c.diff)) + ' ج.م';
      return '<div class="legend-row" style="justify-content:space-between">' +
        '<span class="dot" style="background:' + c.cat.color + '"></span>' +
        '<span class="nm">' + escapeHtml(c.name) + '</span>' +
        '<span class="' + cls + '" style="font-size:12px;font-weight:700">' + txt + '</span></div>';
    }).join('');

    body.innerHTML =
      '<div class="kpi-grid">' +
        '<div class="kpi wide"><span class="k-label">إجمالي ' + escapeHtml(monthLabel(key)) + '</span>' +
          '<div class="val">' + moneyHTML(total) + '</div>' +
          '<div class="sub">' + num(list.length) + ' مصروف · متوسط ' + moneyHTML(perDay) + ' في اليوم</div></div>' +
        deltaHtml +
        '<div class="kpi"><span class="k-label">أكبر فئة</span><div class="val">' + escapeHtml(biggest.name) + '</div>' +
          '<div class="sub">' + moneyHTML(biggest.total) + ' · ' + pctHTML(Math.round((biggest.total / total) * 100)) + ' من الشهر</div></div>' +
        '<div class="kpi"><span class="k-label">أكبر مصروف واحد</span><div class="val">' + moneyHTML(maxExpense.amount) + '</div>' +
          '<div class="sub">' + escapeHtml(maxExpense.category) + ' · ' + escapeHtml(dateLabel(maxExpense.date)) + '</div></div>' +
      '</div>' +
      '<div class="card"><div class="section-title">فلوسك راحت فين</div>' +
        '<div class="donut-wrap"><div class="donut-center">' + donutSVG(segments, 132) +
        '<div class="c-in"><span>الشهر</span><strong>' + num(fmtMoney(total)) + '</strong></div></div>' +
        '<div class="legend">' + legend + '</div></div></div>' +
      '<div class="card"><div class="section-title">الفئات بالتفصيل</div><div class="bars">' + bars + '</div></div>' +
      (changeRows ? '<div class="card"><div class="section-title">التغيير عن الشهر اللي فات</div><div class="legend">' + changeRows + '</div></div>' : '') +
      '<div class="card"><div class="section-title">أكبر ٥ مصاريف</div><div class="top-list">' + top + '</div></div>';
  }


  /* ---------------- debts (فلوس عليا) ---------------- */

  function debtPaid(d) {
    var paid = (d.payments || []).reduce(function (a, p) { return a + p.amount; }, 0);
    return Math.round(paid * 100) / 100;
  }

  function debtRemaining(d) {
    var r = Math.round((d.amount - debtPaid(d)) * 100) / 100;
    return r > 0 ? r : 0;
  }

  function personGroups() {
    var map = {}, order = [];
    (state.debts || []).forEach(function (d) {
      if (!map[d.person]) {
        map[d.person] = { name: d.person, debts: [], remaining: 0, paid: 0, total: 0, last: '' };
        order.push(d.person);
      }
      var g = map[d.person];
      g.debts.push(d);
      g.total += d.amount;
      g.paid += debtPaid(d);
      g.remaining += debtRemaining(d);
      var last = d.date;
      (d.payments || []).forEach(function (p) { if (p.date > last) last = p.date; });
      if (last > g.last) g.last = last;
    });
    return order.map(function (n) { return map[n]; }).sort(function (a, b) {
      var ao = a.remaining > 0.004 ? 1 : 0, bo = b.remaining > 0.004 ? 1 : 0;
      if (ao !== bo) return bo - ao;
      if (Math.abs(b.remaining - a.remaining) > 0.004) return b.remaining - a.remaining;
      return a.name < b.name ? -1 : 1;
    });
  }

  function renderDebts() {
    var el = $('debtsTotal');
    if (!el) return;
    var groups = personGroups();
    var total = groups.reduce(function (a, g) { return a + Math.max(0, g.remaining); }, 0);
    $('debtsTotal').textContent = fmtMoneyUnit(total);
    $('debtsPeople').textContent = String(groups.filter(function (g) { return g.remaining > 0.004; }).length);

    var wrap = $('debtList');
    if (!groups.length) {
      wrap.innerHTML = '<div class="empty"><span class="big">🤝</span>مفيش ديون مسجلة.<br>لو استلفت من حد، سجّلها هنا وفضل متابع المتبقي.</div>';
      return;
    }
    wrap.innerHTML = groups.map(function (g) {
      var open = g.remaining > 0.004;
      var sub = open
        ? 'استلفت ' + moneyHTML(g.total) + ' · دفعت ' + moneyHTML(g.paid)
        : 'مسدد بالكامل · ' + escapeHtml(dateLabel(g.last));
      return '<button class="debt-row" type="button" data-person="' + escapeHtml(g.name) + '">' +
        '<span class="avatar">' + escapeHtml(g.name.slice(0, 1)) + '</span>' +
        '<span class="txt"><span class="nm">' + escapeHtml(g.name) + '</span>' +
        '<span class="sub">' + sub + '</span></span>' +
        '<span class="amt' + (open ? '' : ' settled') + '">' + moneyHTML(open ? g.remaining : 0) + '</span>' +
        '</button>';
    }).join('');
  }

  function debtDateField(id, value) {
    return '<div class="field"><label for="' + id + '">التاريخ</label>' +
      '<input id="' + id + '" type="date" value="' + value + '">' +
      '<p class="hint" id="' + id + 'Line">' + escapeHtml(dateLabel(value)) + '</p></div>';
  }

  function wireDateLine(id) {
    var input = $(id), line = $(id + 'Line');
    if (!input || !line) return;
    input.addEventListener('change', function () {
      var v = input.value;
      line.textContent = /^\d{4}-\d{2}-\d{2}$/.test(v) ? dateLabel(v) : '';
    });
  }

  function openAddDebt(person) {
    var names = personGroups().map(function (g) { return g.name; });
    var list = names.map(function (n) { return '<option value="' + escapeHtml(n) + '"></option>'; }).join('');
    openSheet('ضيف دين',
      '<div class="field"><label for="dPerson">اسم الشخص</label>' +
        '<input id="dPerson" type="text" list="peopleList" autocomplete="off" placeholder="مثال: أحمد" value="' + escapeHtml(person || '') + '">' +
        '<datalist id="peopleList">' + list + '</datalist></div>' +
      '<div class="field"><label for="dAmount">المبلغ</label>' +
        '<input id="dAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      debtDateField('dDate', todayISO()) +
      '<div class="field"><label for="dNote">ملاحظة <span class="muted">(اختياري)</span></label>' +
        '<input id="dNote" type="text" placeholder="مثال: استلفت للمذاكرة"></div>' +
      '<button class="btn-primary" id="btnSaveDebt" type="button">سجّل الدين</button>');
    wireDateLine('dDate');
    $('btnSaveDebt').addEventListener('click', function () {
      var person = $('dPerson').value.trim().replace(/\s+/g, ' ');
      var amount = parseAmount($('dAmount').value);
      var date = $('dDate').value;
      if (!person) { toast('اكتب اسم الشخص', true); return; }
      if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', true); return; }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', true); return; }
      state.debts.push({
        id: uid(), person: person, amount: Math.round(amount * 100) / 100,
        date: date, note: $('dNote').value.trim(), createdAt: Date.now(), payments: []
      });
      if (!saveState()) return;
      closeSheet();
      toast('اتسجل: ' + fmtMoney(amount) + ' ج.م لـ' + person);
      renderAll();
      openPerson(person);
    });
  }

  function openPerson(name) {
    var g = personGroups().filter(function (x) { return x.name === name; })[0];
    if (!g) return;
    var cards = g.debts.slice().sort(function (a, b) {
      return a.date === b.date ? (b.createdAt || 0) - (a.createdAt || 0) : (a.date < b.date ? 1 : -1);
    }).map(function (d) {
      var rem = debtRemaining(d), paid = debtPaid(d);
      var pays = (d.payments || []).slice().sort(function (a, b) {
        return a.date === b.date ? (b.createdAt || 0) - (a.createdAt || 0) : (a.date < b.date ? 1 : -1);
      }).map(function (p) {
        return '<div class="pay-row"><span>' + escapeHtml(dateLabel(p.date)) + (p.note ? ' · ' + escapeHtml(p.note) : '') +
          '</span><span>' + moneyHTML(p.amount) + '</span></div>';
      }).join('');
      return '<div class="debt-card">' +
        '<div class="debt-head"><div><div class="debt-amt">' + moneyHTML(d.amount) + '</div>' +
        '<div class="debt-meta">' + escapeHtml(dateLabel(d.date)) + (d.note ? ' · ' + escapeHtml(d.note) : '') + '</div></div>' +
        '<div class="debt-rem"><span class="k-label">متبقي</span><strong>' + moneyHTML(rem) + '</strong></div></div>' +
        (paid > 0 ? '<div class="debt-paid">دفعت ' + moneyHTML(paid) + '</div>' : '') +
        (pays ? '<div class="pay-list">' + pays + '</div>' : '') +
        '<div class="debt-actions">' +
          (rem > 0.004
            ? '<button class="btn-ghost" type="button" data-pay="' + d.id + '">سجّل دفعة</button>' +
              '<button class="btn-ghost" type="button" data-settle="' + d.id + '">اقفله</button>'
            : '<span class="settled-tag">تم السداد</span>') +
          '<button class="icon-btn small danger" type="button" data-deldebt="' + d.id + '" aria-label="حذف الدين">' +
            '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div></div>';
    }).join('');

    openSheet('دين ' + name,
      '<div class="card person-total"><span class="k-label">المتبقي لـ' + escapeHtml(name) + '</span>' +
        '<strong>' + moneyHTML(Math.max(0, g.remaining)) + '</strong></div>' +
      cards +
      '<button class="btn-primary" id="btnAddDebtFor" type="button">+ ضيف دين جديد لـ' + escapeHtml(name) + '</button>');

    $('btnAddDebtFor').addEventListener('click', function () { openAddDebt(name); });

    Array.prototype.forEach.call(document.querySelectorAll('[data-pay]'), function (b) {
      b.addEventListener('click', function () { openPayment(b.getAttribute('data-pay')); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-settle]'), function (b) {
      b.addEventListener('click', function () {
        var d = state.debts.filter(function (x) { return x.id === b.getAttribute('data-settle'); })[0];
        if (!d) return;
        var rem = debtRemaining(d);
        openConfirm('تقفل الدين ده؟', 'هيتسجل سداد كامل بقيمة ' + fmtMoney(rem) + ' ج.م بتاريخ النهارده.', 'اقفله', function () {
          d.payments.push({ id: uid(), amount: rem, date: todayISO(), note: 'سداد كامل', createdAt: Date.now() });
          if (!saveState()) return;
          closeSheet();
          toast('اتقفل: ' + fmtMoney(rem) + ' ج.م');
          renderAll();
          openPerson(d.person);
        });
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-deldebt]'), function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-deldebt');
        openConfirm('حذف الدين؟', 'هيتشال هو وكل الدفعات المسجلة عليه.', 'احذف', function () {
          state.debts = state.debts.filter(function (x) { return x.id !== id; });
          if (!saveState()) return;
          closeSheet();
          toast('اتحذف');
          renderAll();
        }, true);
      });
    });
  }

  function openPayment(debtId) {
    var d = state.debts.filter(function (x) { return x.id === debtId; })[0];
    if (!d) return;
    var rem = debtRemaining(d);
    openSheet('سجّل دفعة لـ' + d.person,
      '<p class="hint" style="margin:0 0 4px">المتبقي حالياً ' + moneyHTML(rem) + ' من أصل ' + moneyHTML(d.amount) + '</p>' +
      '<div class="field"><label for="pAmount">المبلغ اللي دفعته</label>' +
        '<input id="pAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      debtDateField('pDate', todayISO()) +
      '<div class="field"><label for="pNote">ملاحظة <span class="muted">(اختياري)</span></label>' +
        '<input id="pNote" type="text" placeholder="مثال: دفعة أولى"></div>' +
      '<button class="btn-primary" id="btnSavePayment" type="button">سجّل الدفعة</button>' +
      '<button class="btn-ghost" id="btnPayAll" type="button">دفعت المتبقي كله (' + fmtMoney(rem) + ' ج.م)</button>');
    wireDateLine('pDate');

    function addPayment(amount, note) {
      if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', true); return; }
      var date = $('pDate').value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', true); return; }
      d.payments.push({ id: uid(), amount: Math.round(amount * 100) / 100, date: date, note: note || '', createdAt: Date.now() });
      if (!saveState()) return;
      closeSheet();
      var left = debtRemaining(d);
      toast(left > 0.004 ? 'اتسجلت الدفعة · باقي ' + fmtMoney(left) + ' ج.م' : 'اتسجلت الدفعة · الدين اتقفل');
      renderAll();
      openPerson(d.person);
    }

    $('btnSavePayment').addEventListener('click', function () {
      addPayment(parseAmount($('pAmount').value), $('pNote').value.trim());
    });
    $('btnPayAll').addEventListener('click', function () { addPayment(rem, 'سداد كامل'); });
  }

  function exportDebtsCSV() {
    if (!state.debts.length) { toast('مفيش ديون تتصدّر', true); return; }
    var rows = [['الشخص', 'النوع', 'المبلغ', 'التاريخ', 'ملاحظة']];
    state.debts.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (d) {
      rows.push([d.person, 'دين', String(d.amount), d.date, d.note || '']);
      (d.payments || []).slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).forEach(function (p) {
        rows.push([d.person, 'دفعة', String(p.amount), p.date, p.note || '']);
      });
    });
    downloadCSV(rows, 'masareefy-debts-' + todayISO() + '.csv');
  }

  /* ---------------- tabs ---------------- */

  function setTab(tab, skipHash) {
    ui.tab = tab;
    TABS.forEach(function (t) {
      var view = document.getElementById('view-' + t);
      if (view) view.hidden = t !== tab;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar .tab'), function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab ? 'true' : 'false');
    });
    if (!skipHash) {
      var h = '#/' + tab;
      if (location.hash !== h) history.replaceState(null, '', h);
    }
    window.scrollTo(0, 0);
  }

  /* ---------------- add expense ---------------- */

  function saveExpense() {
    var amount = parseAmount($('amount').value);
    if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', true); $('amount').focus(); return; }
    var date = $('date').value || todayISO();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', true); return; }
    var cat = ui.selectedCat || (state.categories[0] && state.categories[0].name);
    if (!cat) { toast('اختار فئة الأول', true); return; }

    state.expenses.push({
      id: uid(),
      amount: Math.round(amount * 100) / 100,
      category: cat,
      date: date,
      note: $('note').value.trim(),
      createdAt: Date.now()
    });
    if (!saveState()) return;
    try { localStorage.setItem(LAST_CAT_KEY, cat); } catch (e) { /* ignore */ }

    $('amount').value = '';
    $('note').value = '';
    toast('اتسجل: ' + fmtMoney(amount) + ' ج.م — ' + cat);
    ui.logMonth = monthKey(date);
    ui.analysisMonth = monthKey(date);
    renderAll();
    $('amount').focus();
  }

  /* ---------------- sheet ---------------- */

  var lastFocused = null;

  function openSheet(title, html) {
    lastFocused = document.activeElement;
    $('sheetTitle').textContent = title;
    $('sheetBody').innerHTML = html;
    $('sheetBackdrop').hidden = false;
    $('sheet').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSheet() {
    $('sheetBackdrop').hidden = true;
    $('sheet').hidden = true;
    document.body.style.overflow = '';
    ui.editingId = null;
    if (lastFocused && lastFocused.focus) { try { lastFocused.focus(); } catch (e) { /* ignore */ } }
  }

  function openEdit(id) {
    var e = state.expenses.filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    ui.editingId = id;
    var options = state.categories.map(function (c) {
      return '<option value="' + escapeHtml(c.name) + '"' + (c.name === e.category ? ' selected' : '') + '>' + escapeHtml(c.name) + '</option>';
    }).join('');
    openSheet('تعديل مصروف',
      '<div class="field"><label for="editAmount">المبلغ</label>' +
        '<input id="editAmount" type="text" inputmode="decimal" value="' + fmtMoney(e.amount) + '"></div>' +
      '<div class="field"><label for="editCat">الفئة</label>' +
        '<select id="editCat" style="width:100%;background:var(--surface-2);border:1px solid var(--line-soft);border-radius:12px;padding:11px 12px;font-size:15px">' + options + '</select></div>' +
      '<div class="field"><label for="editDate">التاريخ</label><input id="editDate" type="date" value="' + e.date + '">' +
        '<p class="hint" id="editDateLine">' + escapeHtml(dateLabel(e.date)) + '</p></div>' +
      '<div class="field"><label for="editNote">ملاحظة</label><input id="editNote" type="text" value="' + escapeHtml(e.note) + '"></div>' +
      '<button class="btn-primary" id="btnEditSave" type="button">حفظ التعديلات</button>' +
      '<button class="btn-ghost danger" id="btnEditDelete" type="button">حذف المصروف</button>');

    $('editDate').addEventListener('change', function () {
      var v = $('editDate').value;
      $('editDateLine').textContent = /^\d{4}-\d{2}-\d{2}$/.test(v) ? dateLabel(v) : '';
    });

    $('btnEditSave').addEventListener('click', function () {
      var amount = parseAmount($('editAmount').value);
      if (!(amount > 0)) { toast('المبلغ مش مظبوط', true); return; }
      var date = $('editDate').value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', true); return; }
      e.amount = Math.round(amount * 100) / 100;
      e.category = $('editCat').value;
      e.date = date;
      e.note = $('editNote').value.trim();
      if (!saveState()) return;
      closeSheet();
      toast('اتعدّل');
      renderAll();
    });

    $('btnEditDelete').addEventListener('click', function () {
      openConfirm('حذف المصروف؟', 'هيتشال نهائي من السجل.', 'احذف', function () {
        state.expenses = state.expenses.filter(function (x) { return x.id !== e.id; });
        if (!saveState()) return;
        closeSheet();
        toast('اتحذف');
        renderAll();
      });
    });
  }

  function openConfirm(title, text, okLabel, onOk, danger) {
    openSheet(title,
      '<p style="color:var(--text-dim);font-size:13.5px;line-height:1.8">' + text + '</p>' +
      '<button class="btn-primary" id="btnConfirmOk" type="button"' + (danger ? ' style="background:linear-gradient(180deg,#ff8080,#ef5b5b);color:#2a0808"' : '') + '>' + escapeHtml(okLabel) + '</button>' +
      '<button class="btn-ghost" id="btnConfirmCancel" type="button">إلغاء</button>');
    $('btnConfirmOk').addEventListener('click', function () { onOk(); });
    $('btnConfirmCancel').addEventListener('click', closeSheet);
  }

  /* ---------------- settings ---------------- */

  function openSettings() {
    openSheet('الإعدادات',
      '<div class="settings-note">بياناتك محفوظة في المتصفح ده بس، على الجهاز. مفيش سيرفر ومحدش بيشوفها غيرك. لو مسحت بيانات المتصفح هتتمسح، فصدّر نسخة احتياطية كل فترة.</div>' +
      '<button class="btn-ghost" id="btnManageCats" type="button">إدارة الفئات</button>' +
      '<button class="btn-ghost" id="btnExport" type="button">تصدير كل المصاريف (CSV)</button>' +
      '<button class="btn-ghost" id="btnImport" type="button">استيراد من CSV</button>' +
      '<button class="btn-ghost" id="btnExportDebts" type="button">تصدير الديون (CSV)</button>' +
      '<button class="btn-ghost danger" id="btnWipe" type="button">مسح كل البيانات</button>');

    $('btnManageCats').addEventListener('click', openCategoryManager);
    $('btnExport').addEventListener('click', exportCSV);
    $('btnImport').addEventListener('click', function () { $('importFile').click(); });
    $('btnExportDebts').addEventListener('click', exportDebtsCSV);
    $('btnWipe').addEventListener('click', function () {
      openConfirm('مسح كل البيانات؟', 'كل المصاريف والفئات اللي ضفتها هتتمسح من المتصفح. الخطوة دي مش بترجع.', 'امسح كل حاجة', function () {
        state.expenses = [];
        state.debts = [];
        state.categories = DEFAULT_CATEGORIES.map(function (c) { return { id: c.id, name: c.name, color: c.color, icon: c.icon, custom: false }; });
        saveState();
        closeSheet();
        toast('اتمسح كله');
        renderAll();
      }, true);
    });
  }

  function openCategoryManager() {
    var rows = state.categories.map(function (c) {
      var count = state.expenses.filter(function (e) { return e.category === c.name; }).length;
      return '<div class="cat-manage-row">' +
        '<span class="ico" style="background:' + hexToRgba(c.color, .14) + ';color:' + c.color + '">' + iconFor(c) + '</span>' +
        '<span class="nm">' + escapeHtml(c.name) + '</span>' +
        '<span class="cnt">' + count + ' مصروف</span>' +
        (c.custom ? '<button class="icon-btn small danger" type="button" data-delcat="' + escapeHtml(c.name) + '" aria-label="حذف ' + escapeHtml(c.name) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' : '') +
        '</div>';
    }).join('');

    openSheet('الفئات',
      '<div class="cat-manage">' + rows + '</div>' +
      '<div class="field" style="margin-top:6px"><label for="newCatName">اسم فئة جديدة</label>' +
        '<input id="newCatName" type="text" placeholder="مثال: هدايا" maxlength="24"></div>' +
      '<div class="field"><label>اللون</label><div class="color-row" id="colorRow">' +
        PALETTE.map(function (c, i) {
          return '<button type="button" class="color-dot" data-color="' + c + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '" style="background:' + c + '" aria-label="لون"></button>';
        }).join('') + '</div></div>' +
      '<button class="btn-primary" id="btnAddCat" type="button">ضيف الفئة</button>');

    var picked = PALETTE[0];
    Array.prototype.forEach.call(document.querySelectorAll('#colorRow .color-dot'), function (b) {
      b.addEventListener('click', function () {
        picked = b.getAttribute('data-color');
        Array.prototype.forEach.call(document.querySelectorAll('#colorRow .color-dot'), function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
      });
    });

    $('btnAddCat').addEventListener('click', function () {
      var name = $('newCatName').value.trim().replace(/\s+/g, ' ');
      if (!name) { toast('اكتب اسم الفئة', true); return; }
      if (state.categories.some(function (c) { return c.name === name; })) { toast('الفئة دي موجودة', true); return; }
      state.categories.push({ id: uid(), name: name, color: picked, icon: 'tag', custom: true });
      saveState();
      ui.selectedCat = name;
      closeSheet();
      toast('اتضافت: ' + name);
      renderAll();
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-delcat]'), function (b) {
      b.addEventListener('click', function () {
        var name = b.getAttribute('data-delcat');
        var used = state.expenses.filter(function (e) { return e.category === name; }).length;
        openConfirm('حذف الفئة «' + escapeHtml(name) + '»؟',
          used ? 'فيها ' + used + ' مصروف، وهيتنقلوا لفئة «تانية».' : 'مفيش مصاريف فيها.',
          'احذف الفئة', function () {
            state.categories = state.categories.filter(function (c) { return c.name !== name; });
            state.expenses.forEach(function (e) { if (e.category === name) e.category = 'تانية'; });
            if (ui.selectedCat === name) ui.selectedCat = 'تانية';
            saveState();
            closeSheet();
            toast('اتحذفت');
            renderAll();
          }, true);
      });
    });
  }

  /* ---------------- CSV ---------------- */

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function downloadCSV(rows, filename) {
    var csv = '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast('الملف اتنزّل');
  }

  function exportCSV() {
    if (!state.expenses.length) { toast('مفيش بيانات تتصدّر', true); return; }
    var rows = [['التاريخ', 'المبلغ', 'الفئة', 'ملاحظة']];
    state.expenses.slice().sort(function (a, b) {
      return a.date === b.date ? (a.createdAt || 0) - (b.createdAt || 0) : (a.date < b.date ? -1 : 1);
    }).forEach(function (e) {
      rows.push([e.date, String(e.amount), e.category, e.note || '']);
    });
    downloadCSV(rows, 'masareefy-' + todayISO() + '.csv');
  }

  function parseCSV(text) {
    text = text.replace(/^\ufeff/, '');
    var rows = [], row = [], field = '', inQuotes = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else inQuotes = false;
        } else field += ch;
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field); field = '';
      } else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(field); field = '';
        if (row.some(function (c) { return c.trim() !== ''; })) rows.push(row);
        row = [];
      } else field += ch;
    }
    row.push(field);
    if (row.some(function (c) { return c.trim() !== ''; })) rows.push(row);
    return rows;
  }

  function normDate(raw) {
    var s = String(raw || '').trim();
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) {
      var p = s.split('-');
      return p[0] + '-' + pad(Number(p[1])) + '-' + pad(Number(p[2]));
    }
    var m = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/);
    if (m) {
      var d = Number(m[1]), mo = Number(m[2]), y = Number(m[3]);
      if (y < 100) y += 2000;
      if (mo > 12 && d <= 12) { var tmp = d; d = mo; mo = tmp; } /* mm/dd */
      if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
      return y + '-' + pad(mo) + '-' + pad(d);
    }
    var t = Date.parse(s);
    if (!isNaN(t)) {
      var dt = new Date(t);
      return dt.getFullYear() + '-' + pad(dt.getMonth() + 1) + '-' + pad(dt.getDate());
    }
    return null;
  }

  function handleImportFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var rows = parseCSV(String(reader.result || ''));
      if (!rows.length) { toast('الملف فاضي', true); return; }
      var head = rows[0].map(function (c) { return c.trim().toLowerCase(); });
      var hasHeader = head.some(function (c) { return c === 'التاريخ' || c === 'date' || c === 'المبلغ' || c === 'amount'; });
      var body = hasHeader ? rows.slice(1) : rows;
      var parsed = [], bad = 0;
      body.forEach(function (r) {
        if (r.length < 2) { bad++; return; }
        var date = normDate(r[0]);
        var amount = parseAmount(r[1]);
        var cat = (r[2] || '').trim() || 'تانية';
        var note = (r[3] || '').trim();
        if (!date || !(amount > 0)) { bad++; return; }
        parsed.push({ id: uid(), amount: Math.round(amount * 100) / 100, category: cat, date: date, note: note, createdAt: Date.now() });
      });
      if (!parsed.length) { toast('مفيش صفوف صالحة في الملف', true); return; }

      openSheet('استيراد ' + parsed.length + ' مصروف',
        '<p style="color:var(--text-dim);font-size:13.5px;line-height:1.8">لقي ' + parsed.length + ' صف صالح' + (bad ? ' و' + bad + ' صف مش مفهوم هيتخطى' : '') + '. تحب تضيفهم على اللي موجود ولا تستبدل كل حاجة؟</p>' +
        '<button class="btn-primary" id="btnImportMerge" type="button">ضيف على الموجود</button>' +
        '<button class="btn-ghost" id="btnImportReplace" type="button">استبدل كل البيانات</button>' +
        '<button class="btn-ghost" id="btnImportCancel" type="button">إلغاء</button>');

      function adopt(list) {
        parsed.forEach(function (e) {
          if (!state.categories.some(function (c) { return c.name === e.category; })) {
            state.categories.push({ id: uid(), name: e.category, color: PALETTE[state.categories.length % PALETTE.length], icon: 'tag', custom: true });
          }
        });
        state.expenses = list;
        saveState();
        closeSheet();
        toast('اتستورد ' + parsed.length + ' مصروف');
        renderAll();
      }

      $('btnImportMerge').addEventListener('click', function () { adopt(state.expenses.concat(parsed)); });
      $('btnImportReplace').addEventListener('click', function () { adopt(parsed); });
      $('btnImportCancel').addEventListener('click', closeSheet);
    };
    reader.readAsText(file, 'utf-8');
  }

  /* ---------------- wiring ---------------- */

  function init() {
    var dateInput = $('date');
    dateInput.value = todayISO();
    dateInput.max = isoAddDays(todayISO(), 366);

    // tabs
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar .tab'), function (b) {
      b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
    });

    var hashTab = (location.hash || '').replace('#/', '');
    if (TABS.indexOf(hashTab) >= 0) ui.tab = hashTab;
    setTab(ui.tab, true);
    window.addEventListener('hashchange', function () {
      var t = (location.hash || '').replace('#/', '');
      if (TABS.indexOf(t) >= 0 && t !== ui.tab) setTab(t, true);
    });

    // amount
    var amountInput = $('amount');
    amountInput.addEventListener('input', function () {
      var v = parseAmount(amountInput.value);
      $('btnSave').disabled = !(v > 0);
    });
    amountInput.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); saveExpense(); }
    });

    dateInput.addEventListener('change', function () { renderDateLine(); syncQuickDates(); });
    $('btnSave').addEventListener('click', saveExpense);
    $('note').addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); saveExpense(); }
    });

    // category chips
    $('catGrid').addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-cat]');
      if (!btn) return;
      ui.selectedCat = btn.getAttribute('data-cat');
      renderCatGrid();
    });

    // quick dates
    Array.prototype.forEach.call(document.querySelectorAll('#quickDates button'), function (b) {
      b.addEventListener('click', function () {
        var off = Number(b.getAttribute('data-offset'));
        dateInput.value = isoAddDays(todayISO(), off);
        renderDateLine();
        syncQuickDates();
      });
    });

    // month navigation
    Array.prototype.forEach.call(document.querySelectorAll('[data-month-nav]'), function (b) {
      b.addEventListener('click', function () {
        var target = b.closest('#logMonthbar') ? 'log' : 'analysis';
        var delta = Number(b.getAttribute('data-month-nav'));
        if (target === 'log') ui.logMonth = shiftMonth(ui.logMonth, delta);
        else ui.analysisMonth = shiftMonth(ui.analysisMonth, delta);
        renderLog(); renderAnalysis();
      });
    });
    $('logMonthLabel').addEventListener('click', function () {
      ui.logMonth = monthKey(todayISO()); renderLog();
    });
    $('analysisMonthLabel').addEventListener('click', function () {
      ui.analysisMonth = monthKey(todayISO()); renderAnalysis();
    });

    // search
    $('search').addEventListener('input', function () {
      ui.search = $('search').value;
      renderLog();
    });

    // log item click
    $('logList').addEventListener('click', function (ev) {
      var item = ev.target.closest('[data-edit]');
      if (item) openEdit(item.getAttribute('data-edit'));
    });

    // sheet
    $('sheetClose').addEventListener('click', closeSheet);
    $('sheetBackdrop').addEventListener('click', closeSheet);
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !$('sheet').hidden) closeSheet();
    });

    // debts
    $('btnAddDebt').addEventListener('click', function () { openAddDebt(''); });
    $('debtList').addEventListener('click', function (ev) {
      var row = ev.target.closest('[data-person]');
      if (row) openPerson(row.getAttribute('data-person'));
    });

    // settings
    $('btnSettings').addEventListener('click', openSettings);

    // new category shortcut
    $('btnNewCat').addEventListener('click', openCategoryManager);

    // import
    $('importFile').addEventListener('change', function () {
      var f = $('importFile').files && $('importFile').files[0];
      if (f) handleImportFile(f);
      $('importFile').value = '';
    });

    renderAll();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
