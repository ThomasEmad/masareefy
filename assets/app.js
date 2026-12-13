/* ============================================================
   مصاريفي — app
   data stays in this browser (localStorage). no server.
   ============================================================ */
(function () {
  'use strict';

  var STORE_KEY = 'masareefy.v1';
  var TABS = ['home', 'insights', 'debts', 'loans'];

  var ICONS = {
    home: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 10.6 12 4l8 6.6V19a1.4 1.4 0 0 1-1.4 1.4h-3.9v-6h-5.4v6H5.4A1.4 1.4 0 0 1 4 19v-8.4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    food: '<svg viewBox="0 0 24 24" fill="none"><path d="M6.5 3v6.5a2.4 2.4 0 0 0 4.8 0V3M8.9 9.5V21M17 3c-1.5 1.2-2.2 3-2.2 5 0 1.4.8 2.3 2.2 2.3V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bus: '<svg viewBox="0 0 24 24" fill="none"><rect x="4.5" y="4.5" width="15" height="12.5" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M4.5 11h15M8 17v2.5M16 17v2.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="8.5" cy="13.8" r="1" fill="currentColor"/><circle cx="15.5" cy="13.8" r="1" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 6A1.5 1.5 0 0 1 6 4.5h3.5a2 2 0 0 1 2 2v12.5a2 2 0 0 0-2-2H6A1.5 1.5 0 0 1 4.5 15.5V6ZM19.5 6A1.5 1.5 0 0 0 18 4.5h-3.5a2 2 0 0 0-2 2v12.5a2 2 0 0 1 2-2H18a1.5 1.5 0 0 0 1.5-1.5V6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none"><rect x="7.5" y="2.5" width="9" height="19" rx="2.4" stroke="currentColor" stroke-width="1.7"/><path d="M10.8 18.6h2.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    cup: '<svg viewBox="0 0 24 24" fill="none"><path d="M5.5 8h10.5v6.2A4.3 4.3 0 0 1 11.7 18.5h-1.9A4.3 4.3 0 0 1 5.5 14.2V8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M16 9.6h1.6a2 2 0 0 1 0 4H16M5 21h11" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 19.6s-6.8-4.1-6.8-8.7a3.9 3.9 0 0 1 6.8-2.5 3.9 3.9 0 0 1 6.8 2.5c0 4.6-6.8 8.7-6.8 8.7Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none"><path d="M20 4 4 10.4l6 2.5 2.4 6L20 4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    tag: '<svg viewBox="0 0 24 24" fill="none"><path d="M11.5 3.7H5.4A1.7 1.7 0 0 0 3.7 5.4v6.1c0 .4.2.9.5 1.2l7.9 7.9a1.7 1.7 0 0 0 2.4 0l5.4-5.4a1.7 1.7 0 0 0 0-2.4l-7.9-7.9a1.7 1.7 0 0 0-1.5-.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.3" fill="currentColor"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none"><path d="M3.6 8.6A2.6 2.6 0 0 1 6.2 6h11.6a2.6 2.6 0 0 1 2.6 2.6v6.8a2.6 2.6 0 0 1-2.6 2.6H6.2a2.6 2.6 0 0 1-2.6-2.6V8.6Z" stroke="currentColor" stroke-width="1.7"/><path d="M3.6 10.8h16.8" stroke="currentColor" stroke-width="1.7"/><circle cx="16.6" cy="14.6" r="1.3" fill="currentColor"/></svg>',
    collect: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4v9.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="m8.2 9.8 3.8 3.8 3.8-3.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.8 15.6v2.1a1.7 1.7 0 0 0 1.7 1.7h11a1.7 1.7 0 0 0 1.7-1.7v-2.1" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 19.2h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><rect x="5.2" y="12" width="3.2" height="5.2" rx="1.1" fill="currentColor"/><rect x="10.4" y="7.6" width="3.2" height="9.6" rx="1.1" fill="currentColor"/><rect x="15.6" y="10.2" width="3.2" height="7" rx="1.1" fill="currentColor"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 5.5v13M5.5 12h13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none"><path d="m14 6-6 6 6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7.5h6M15 7.5h4M5 16.5h4M13 16.5h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="13" cy="7.5" r="2.1" stroke="currentColor" stroke-width="1.7"/><circle cx="11" cy="16.5" r="2.1" stroke="currentColor" stroke-width="1.7"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="5.5" width="16" height="15" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 4.5h9L19 8.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-13A1.5 1.5 0 0 1 6.5 4.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.5 12h7M8.5 15.5h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none"><path d="M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none"><path d="m5.5 12.5 4.2 4.2 8.8-9" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var PALETTE = ['#34d399', '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#f87171'];

  // كل دفعة دين بتتسجل مصروف تحت الفئة دي، عشان تتحسب في اللي اتصرف
  var DEBT_CAT = 'سداد دين';

  var DEFAULT_CATEGORIES = [
    { name: 'سكن', icon: 'home' },
    { name: 'أكل', icon: 'food' },
    { name: 'مواصلات', icon: 'bus' },
    { name: 'دراسة', icon: 'book' },
    { name: 'موبايل ونت', icon: 'phone' },
    { name: 'خروجات', icon: 'cup' },
    { name: 'صحة', icon: 'heart' },
    { name: 'تحويلات للبيت', icon: 'send' },
    { name: DEBT_CAT, icon: 'wallet' },
    { name: 'تانية', icon: 'tag' }
  ];

  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var DAYS = ['الأحد', 'الاتنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  /* ---------------- state ---------------- */

  var state = loadState();
  var ui = {
    screen: 'home',
    addCat: null,
    addAmount: '',
    addDate: todayISO(),
    addNote: '',
    logMonth: monthKey(todayISO()),
    insMonth: monthKey(todayISO()),
    search: '',
    person: null,
    loanPerson: null,
    recName: '',
    recAmount: '',
    recDay: 1,
    recCat: null
  };

  function loadState() {
    var data = {
      version: 2,
      expenses: [],
      categories: [],
      debts: [],
      loans: [],
      recurring: [],
      goal: { name: '', target: 0, due: '', deposits: [] },
      settings: { budget: 0, catBudgets: {}, fixed: [], wants: [], repayMonthly: 0, collectMonthly: 0 },
      createdAt: new Date().toISOString()
    };
    var raw = null;
    try { raw = localStorage.getItem(STORE_KEY); } catch (e) { raw = null; }
    if (raw) {
      try {
        var p = JSON.parse(raw);
        if (p && Array.isArray(p.expenses)) {
          data.expenses = p.expenses.filter(function (e) {
            return e && typeof e.amount === 'number' && isFinite(e.amount) &&
              typeof e.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(e.date);
          }).map(function (e) {
            return {
              id: e.id || uid(),
              amount: Math.round(e.amount * 100) / 100,
              category: String(e.category || 'تانية'),
              date: e.date,
              note: String(e.note || ''),
              createdAt: e.createdAt || 0,
              recId: e.recId ? String(e.recId) : null,
              recMonth: e.recMonth ? String(e.recMonth) : null,
              payId: e.payId ? String(e.payId) : null,
              debtId: e.debtId ? String(e.debtId) : null
            };
          });
          if (Array.isArray(p.recurring)) {
            data.recurring = p.recurring.filter(function (r) {
              return r && typeof r.amount === 'number' && isFinite(r.amount) && r.amount > 0;
            }).map(function (r) {
              return {
                id: r.id || uid(),
                name: String(r.name || 'مصروف متكرر').slice(0, 40),
                amount: Math.round(r.amount * 100) / 100,
                category: String(r.category || 'تانية'),
                day: Math.min(31, Math.max(1, Number(r.day) || 1)),
                start: /^\d{4}-\d{2}$/.test(r.start) ? r.start : monthKey(todayISO()),
                lastPosted: /^\d{4}-\d{2}$/.test(r.lastPosted) ? r.lastPosted : null,
                active: r.active !== false,
                createdAt: r.createdAt || 0
              };
            });
          }
          if (p.goal && typeof p.goal === 'object') {
            data.goal = {
              name: String(p.goal.name || '').slice(0, 40),
              target: Math.max(0, Number(p.goal.target) || 0),
              due: /^\d{4}-\d{2}-\d{2}$/.test(p.goal.due) ? p.goal.due : '',
              deposits: (Array.isArray(p.goal.deposits) ? p.goal.deposits : []).filter(function (x) {
                return x && typeof x.amount === 'number' && isFinite(x.amount);
              }).map(function (x) {
                return {
                  id: x.id || uid(),
                  amount: Math.round(x.amount * 100) / 100,
                  date: /^\d{4}-\d{2}-\d{2}$/.test(x.date) ? x.date : todayISO(),
                  createdAt: x.createdAt || 0
                };
              })
            };
          }
          if (Array.isArray(p.categories)) {
            data.categories = p.categories.filter(function (c) { return c && c.name; }).map(function (c) {
              return { name: c.name, icon: c.icon || 'tag', custom: !!c.custom };
            });
          }
          if (Array.isArray(p.debts)) {
            data.debts = p.debts.filter(function (d) {
              return d && d.person && typeof d.amount === 'number' && isFinite(d.amount);
            }).map(function (d) {
              return {
                id: d.id || uid(),
                person: String(d.person).trim(),
                amount: Math.round(d.amount * 100) / 100,
                date: /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : todayISO(),
                note: String(d.note || ''),
                createdAt: d.createdAt || 0,
                payments: (Array.isArray(d.payments) ? d.payments : []).filter(function (x) {
                  return x && typeof x.amount === 'number' && isFinite(x.amount);
                }).map(function (x) {
                  return {
                    id: x.id || uid(),
                    amount: Math.round(x.amount * 100) / 100,
                    date: /^\d{4}-\d{2}-\d{2}$/.test(x.date) ? x.date : todayISO(),
                    note: String(x.note || ''),
                    createdAt: x.createdAt || 0
                  };
                })
              };
            });
          }
          if (Array.isArray(p.loans)) {
            data.loans = p.loans.filter(function (l) {
              return l && l.person && typeof l.amount === 'number' && isFinite(l.amount);
            }).map(function (l) {
              return {
                id: l.id || uid(),
                person: String(l.person).trim(),
                amount: Math.round(l.amount * 100) / 100,
                date: /^\d{4}-\d{2}-\d{2}$/.test(l.date) ? l.date : todayISO(),
                note: String(l.note || ''),
                createdAt: l.createdAt || 0,
                receipts: (Array.isArray(l.receipts) ? l.receipts : []).filter(function (x) {
                  return x && typeof x.amount === 'number' && isFinite(x.amount);
                }).map(function (x) {
                  return {
                    id: x.id || uid(),
                    amount: Math.round(x.amount * 100) / 100,
                    date: /^\d{4}-\d{2}-\d{2}$/.test(x.date) ? x.date : todayISO(),
                    note: String(x.note || ''),
                    createdAt: x.createdAt || 0
                  };
                })
              };
            });
          }
          if (p.settings && typeof p.settings === 'object') {
            data.settings.budget = Number(p.settings.budget) || 0;
            if (p.settings.catBudgets && typeof p.settings.catBudgets === 'object') {
              Object.keys(p.settings.catBudgets).forEach(function (k) {
                var v = Number(p.settings.catBudgets[k]);
                if (v > 0) data.settings.catBudgets[k] = v;
              });
            }
            if (Array.isArray(p.settings.fixed)) {
              data.settings.fixed = p.settings.fixed.filter(function (x) { return typeof x === 'string'; });
            }
            if (Array.isArray(p.settings.wants)) {
              data.settings.wants = p.settings.wants.filter(function (x) { return typeof x === 'string'; });
            }
            data.settings.repayMonthly = Number(p.settings.repayMonthly) || 0;
            data.settings.collectMonthly = Number(p.settings.collectMonthly) || 0;
          }
          if (p.createdAt) data.createdAt = p.createdAt;
        }
      } catch (e) { /* corrupt payload: start clean, keep the key */ }
    }

    var have = {};
    data.categories.forEach(function (c) { have[c.name] = true; });
    DEFAULT_CATEGORIES.forEach(function (c) {
      if (!have[c.name]) data.categories.push({ name: c.name, icon: c.icon, custom: false });
    });
    data.expenses.forEach(function (e) {
      if (!data.categories.some(function (c) { return c.name === e.category; })) {
        data.categories.push({ name: e.category, icon: 'tag', custom: true });
      }
    });
    return data;
  }

  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      toast('المتصفح مش قادر يحفظ. جرّب تصدّر نسخة احتياطية.', null, true);
      return false;
    }
  }

  /* ---------------- helpers ---------------- */

  function uid() { return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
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
    return MONTHS[Number(p[1]) - 1] + ' ' + p[0];
  }
  var MONTHS_CHART = ['ينا', 'فبر', 'مار', 'أبر', 'ماي', 'يون', 'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'];
  function monthShort(key) { return MONTHS_CHART[Number(key.split('-')[1]) - 1]; }
  function daysInMonth(key) {
    var p = key.split('-');
    return new Date(Number(p[0]), Number(p[1]), 0).getDate();
  }
  function dateLabel(iso) {
    var p = iso.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    var base = DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()];
    if (iso === todayISO()) return 'النهارده · ' + base;
    if (iso === isoAddDays(todayISO(), -1)) return 'امبارح · ' + base;
    return base;
  }
  function fmtMoney(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(v);
  }
  function num(x) { return '<bdi dir="ltr">' + x + '</bdi>'; }
  function money(n) { return num(fmtMoney(n)) + ' <span class="cur">ج.م</span>'; }
  function moneyPlain(n) { return num(fmtMoney(n)) + ' ج.م'; }
  function fmtMoney0(n) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(Number(n) || 0));
  }
  function money0(n) { return num(fmtMoney0(n)) + ' ج.م'; }
  function pct(v) { return num(Math.round(v) + '%'); }
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function getCat(name) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].name === name) return state.categories[i];
    }
    return { name: name, icon: 'tag', custom: true };
  }
  function iconFor(name) { return ICONS[getCat(name).icon] || ICONS.tag; }
  function parseAmount(value) {
    if (value == null) return NaN;
    var s = String(value)
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); })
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
  function sum(list) { return list.reduce(function (a, e) { return a + e.amount; }, 0); }
  function byCategory(list) {
    var map = {};
    list.forEach(function (e) {
      map[e.category] = (map[e.category] || 0) + e.amount;
    });
    return Object.keys(map).map(function (name) {
      return { name: name, total: Math.round(map[name] * 100) / 100 };
    }).sort(function (a, b) { return b.total - a.total; });
  }
  function debtPaid(d) {
    return Math.round((d.payments || []).reduce(function (a, p) { return a + p.amount; }, 0) * 100) / 100;
  }
  function debtRemaining(d) {
    var r = Math.round((d.amount - debtPaid(d)) * 100) / 100;
    return r > 0 ? r : 0;
  }
  function findPayment(payId) {
    for (var i = 0; i < state.debts.length; i++) {
      var ps = state.debts[i].payments || [];
      for (var j = 0; j < ps.length; j++) {
        if (ps[j].id === payId) return { debt: state.debts[i], pay: ps[j] };
      }
    }
    return null;
  }
  function debtPayNote(d, note) {
    var n = 'سداد لـ' + d.person;
    return note ? n + ' · ' + note : n;
  }
  // دفعة الدين بقت بتتسجل في المصاريف كمان، مربوطة بالدفعة بـ payId
  function addDebtPayment(d, amount, date, note) {
    var amt = Math.round(amount * 100) / 100;
    if (!(amt > 0)) return null;
    var payId = uid();
    var p = { id: payId, amount: amt, date: date, note: note || '', createdAt: Date.now() };
    if (!Array.isArray(d.payments)) d.payments = [];
    d.payments.push(p);
    state.expenses.push({
      id: uid(), amount: amt, category: DEBT_CAT, date: date,
      note: debtPayNote(d, note), createdAt: Date.now(),
      payId: payId, debtId: d.id
    });
    return p;
  }
  function personGroups() {
    var map = {}, order = [];
    state.debts.forEach(function (d) {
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
      return b.remaining - a.remaining;
    });
  }
  function totalOwed() {
    return Math.round(state.debts.reduce(function (a, d) { return a + debtRemaining(d); }, 0) * 100) / 100;
  }
  /* الفلوس اللي ليا: نفس فكرة الديون بس في الاتجاه التاني.
     التحصيل مش مصروف، فمفيش أي حاجة هنا بتلمس state.expenses. */
  function loanReceived(l) {
    return Math.round((l.receipts || []).reduce(function (a, p) { return a + p.amount; }, 0) * 100) / 100;
  }
  function loanRemaining(l) {
    var r = Math.round((l.amount - loanReceived(l)) * 100) / 100;
    return r > 0 ? r : 0;
  }
  function loanGroups() {
    var map = {}, order = [];
    (state.loans || []).forEach(function (l) {
      if (!map[l.person]) {
        map[l.person] = { name: l.person, loans: [], remaining: 0, received: 0, total: 0, last: '' };
        order.push(l.person);
      }
      var g = map[l.person];
      g.loans.push(l);
      g.total += l.amount;
      g.received += loanReceived(l);
      g.remaining += loanRemaining(l);
      var last = l.date;
      (l.receipts || []).forEach(function (p) { if (p.date > last) last = p.date; });
      if (last > g.last) g.last = last;
    });
    return order.map(function (n) { return map[n]; }).sort(function (a, b) {
      var ao = a.remaining > 0.004 ? 1 : 0, bo = b.remaining > 0.004 ? 1 : 0;
      if (ao !== bo) return bo - ao;
      return b.remaining - a.remaining;
    });
  }
  function totalLoanRemaining() {
    return Math.round((state.loans || []).reduce(function (a, l) { return a + loanRemaining(l); }, 0) * 100) / 100;
  }
  /* ---------------- recurring + goal ---------------- */

  function activeRecurring() {
    return (state.recurring || []).filter(function (r) { return r.active; });
  }
  function nextRecurringDate(r) {
    // first month that has not been posted yet, on its day (clamped to the month length)
    var from = r.lastPosted ? shiftMonth(r.lastPosted, 1) : r.start;
    var day = Math.min(r.day, daysInMonth(from));
    return { month: from, iso: from + '-' + pad(day) };
  }
  function runRecurring() {
    var today = todayISO();
    var cur = monthKey(today);
    var todayDay = Number(today.slice(8, 10));
    var posted = [];
    var changed = false;
    (state.recurring || []).forEach(function (r) {
      if (!r.active) return;
      var from = r.lastPosted ? shiftMonth(r.lastPosted, 1) : r.start;
      var guard = 0;
      while (from <= cur && guard < 60) {
        guard++;
        var day = Math.min(r.day, daysInMonth(from));
        var due = from < cur || (from === cur && todayDay >= day);
        if (!due) break;
        var exists = state.expenses.some(function (e) { return e.recId === r.id && e.recMonth === from; });
        if (!exists) {
          state.expenses.push({
            id: uid(), amount: r.amount, category: r.category,
            date: from + '-' + pad(day), note: r.name, createdAt: Date.now(),
            recId: r.id, recMonth: from
          });
          posted.push({ name: r.name, month: from, amount: r.amount });
        }
        r.lastPosted = from;
        changed = true;
        from = shiftMonth(from, 1);
      }
    });
    if (changed) saveState();
    return posted;
  }
  function recurringMonthlyTotal() {
    return Math.round(activeRecurring().reduce(function (a, r) { return a + r.amount; }, 0) * 100) / 100;
  }
  function goalSaved() {
    return Math.round(((state.goal && state.goal.deposits) || []).reduce(function (a, d) { return a + d.amount; }, 0) * 100) / 100;
  }
  function monthsUntil(iso) {
    if (!iso) return 0;
    var today = todayISO();
    var a = new Date(Number(today.slice(0, 4)), Number(today.slice(5, 7)) - 1, 1);
    var b = new Date(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1, 1);
    var m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
    return m > 0 ? m : 0;
  }

  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- toast ---------------- */

  var toastTimer = null, undoFn = null;

  function toast(msg, actionLabel, isError, action) {
    var el = $('toast');
    $('toastText').textContent = msg;
    var btn = $('toastAction');
    undoFn = null;
    if (actionLabel && action) {
      btn.hidden = false;
      btn.textContent = actionLabel;
      undoFn = action;
    } else {
      btn.hidden = true;
    }
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
      undoFn = null;
    }, actionLabel ? 6000 : 2400);
    el.style.borderColor = isError ? 'rgba(239,115,107,.4)' : 'var(--line)';
    $('toastText').style.color = isError ? 'var(--danger)' : 'var(--text)';
  }

  /* ---------------- sheet ---------------- */

  var sheetReturnFocus = null;

  function openSheet(title, html, onMount) {
    sheetReturnFocus = document.activeElement;
    $('sheetTitle').textContent = title;
    $('sheetBody').innerHTML = html;
    $('scrim').hidden = false;
    $('sheet').hidden = false;
    document.body.classList.add('sheet-open');
    document.body.style.overflow = 'hidden';
    if (onMount) onMount();
  }

  function closeSheet() {
    $('scrim').hidden = true;
    $('sheet').hidden = true;
    document.body.classList.remove('sheet-open');
    document.body.style.overflow = '';
    if (sheetReturnFocus && sheetReturnFocus.focus) {
      try { sheetReturnFocus.focus(); } catch (e) { /* ignore */ }
    }
  }

  /* ---------------- router ---------------- */

  function navigate(screen, opts) {
    ui.screen = screen;
    if (opts && opts.person !== undefined) ui.person = opts.person;
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    renderAppbar();
    var host = $('screens');
    var html = '';
    if (ui.screen === 'home') html = screenHome();
    else if (ui.screen === 'log') html = screenLog();
    else if (ui.screen === 'add') html = screenAdd();
    else if (ui.screen === 'insights') html = screenInsights();
    else if (ui.screen === 'debts') html = screenDebts();
    else if (ui.screen === 'loans') html = screenLoans();
    else if (ui.screen === 'settings') html = screenSettings();
    host.innerHTML = html;
    var onTab = TABS.indexOf(ui.screen) >= 0;
    $('tabbar').style.display = onTab ? 'flex' : 'none';
    $('fab').style.display = ui.screen === 'home' ? 'grid' : 'none';
    Array.prototype.forEach.call(document.querySelectorAll('.tab'), function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-tab') === ui.screen ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.side-item[data-nav]'), function (b) {
      if (b.getAttribute('data-nav') === ui.screen) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
  }

  function renderAppbar() {
    var start = '', end = '', title = '';
    if (ui.screen === 'home') {
      title = 'مصاريفي';
      end = '<button type="button" class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICONS.gear + '</button>';
    } else if (ui.screen === 'add') {
      title = 'مصروف جديد';
      start = '<button type="button" class="icon-btn" data-act="close-add" aria-label="رجوع">' + ICONS.back + '</button>';
    } else if (ui.screen === 'log') {
      title = 'كل الحركات';
      start = '<button type="button" class="icon-btn" data-act="home" aria-label="رجوع">' + ICONS.back + '</button>';
    } else if (ui.screen === 'insights') {
      title = 'التحليل';
      end = '<button type="button" class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICONS.gear + '</button>';
    } else if (ui.screen === 'debts') {
      title = 'فلوس عليا';
      end = '<button type="button" class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICONS.gear + '</button>';
    } else if (ui.screen === 'loans') {
      title = 'فلوس ليا';
      end = '<button type="button" class="icon-btn" data-act="settings" aria-label="الإعدادات">' + ICONS.gear + '</button>';
    } else if (ui.screen === 'settings') {
      title = 'الإعدادات';
      start = '<button type="button" class="icon-btn" data-act="home" aria-label="رجوع">' + ICONS.back + '</button>';
    }
    $('appbarTitle').textContent = title;
    $('appbarStart').innerHTML = start;
    $('appbarEnd').innerHTML = end;
  }

  /* ============================================================
     screens
     ============================================================ */

  function monthBudget() { return Number(state.settings.budget) || 0; }
  function catBudget(name) { return Number((state.settings.catBudgets || {})[name]) || 0; }
  function isFixed(name) { return (state.settings.fixed || []).indexOf(name) >= 0; }
  function isWant(name) { return (state.settings.wants || []).indexOf(name) >= 0; }

  function budgetState(key) {
    var list = expensesOfMonth(key);
    var spent = sum(list);
    var budget = monthBudget();
    var remaining = budget > 0 ? Math.round((budget - spent) * 100) / 100 : 0;
    var days = daysInMonth(key);
    var isCurrent = key === monthKey(todayISO());
    var today = isCurrent ? Number(todayISO().slice(8, 10)) : days;
    var daysLeft = Math.max(1, days - today + 1);
    var safe = budget > 0 ? Math.round((remaining / daysLeft) * 100) / 100 : 0;
    var projection = today > 0 ? Math.round((spent / today) * days * 100) / 100 : 0;
    var fixedSpent = sum(list.filter(function (e) { return isFixed(e.category); }));
    return {
      list: list, spent: spent, budget: budget, remaining: remaining, days: days,
      today: today, daysLeft: daysLeft, safe: safe, projection: projection,
      fixedSpent: fixedSpent, isCurrent: isCurrent
    };
  }

  function screenHome() {
    var key = monthKey(todayISO());
    var b = budgetState(key);
    var owed = totalOwed();
    var groups = personGroups().filter(function (g) { return g.remaining > 0.004; });
    var recent = state.expenses.slice().sort(function (a, c) {
      if (a.date === c.date) return (c.createdAt || 0) - (a.createdAt || 0);
      return a.date < c.date ? 1 : -1;
    }).slice(0, 4);

    var hero;
    if (b.budget > 0) {
      var pctUsed = Math.min(100, (b.spent / b.budget) * 100);
      var cls = b.spent > b.budget ? 'over' : (pctUsed > 85 ? 'warn' : '');
      var safeLine = b.remaining >= 0
        ? 'تقدر تصرف <b>' + num(fmtMoney(b.safe)) + ' ج.م</b> في اليوم لباقي الشهر'
        : 'فاتت ميزانيتك بـ<b>' + num(fmtMoney(Math.abs(b.remaining))) + ' ج.م</b>';
      hero = '' +
        '<div class="hero">' +
          '<div class="hero-top"><span class="eyebrow">صرفت في ' + monthLabel(key) + '</span>' +
            '<button type="button" class="link" data-act="log">كل الحركات</button></div>' +
          '<div class="hero-amount">' + num(fmtMoney(b.spent)) + '<span class="cur">ج.م</span></div>' +
          '<div class="meter"><div class="meter-fill ' + cls + '" style="width:' + pctUsed.toFixed(1) + '%"></div></div>' +
          '<div class="meter-legend"><span>متبقي ' + num(fmtMoney(Math.max(0, b.remaining))) + ' ج.م</span>' +
            '<span>من ' + num(fmtMoney(b.budget)) + ' ج.م</span></div>' +
          '<div class="hero-sub">' + safeLine + '</div>' +
        '</div>';
    } else {
      hero = '' +
        '<div class="hero">' +
          '<div class="hero-top"><span class="eyebrow">صرفت في ' + monthLabel(key) + '</span>' +
            '<button type="button" class="link" data-act="log">كل الحركات</button></div>' +
          '<div class="hero-amount">' + num(fmtMoney(b.spent)) + '<span class="cur">ج.م</span></div>' +
          '<div class="hero-sub">حدد ميزانية الشهر عشان أعرف أقولك الباقي كام وتقدر تصرف كام في اليوم.</div>' +
          '<button type="button" class="btn btn-primary btn-block" data-act="edit-budget">حدد ميزانية الشهر</button>' +
        '</div>';
    }

    var recentHtml = recent.length
      ? '<div class="list">' + recent.map(rowExpense).join('') + '</div>'
      : '<div class="empty"><div class="empty-ico">' + ICONS.wallet + '</div>' +
        '<div class="empty-title">لسه مفيش مصاريف</div>' +
        '<div class="empty-text">اضغط + وسجّل أول مصروف، وهتلاقي هنا كل حاجة اتسجلت.</div></div>';

    return '<section class="screen">' +
      hero +
      '<div class="stat-grid">' +
        '<button type="button" class="stat" data-act="tab" data-tab="debts">' +
          '<span class="eyebrow">عليك</span>' +
          '<span class="stat-value">' + num(fmtMoney(owed)) + '</span>' +
          '<span class="stat-note">' + (groups.length ? 'لـ' + num(groups.length) + ' أشخاص' : 'مفيش ديون') + '</span>' +
        '</button>' +
        '<div class="stat">' +
          '<span class="eyebrow">ثابت الشهر</span>' +
          '<span class="stat-value">' + num(fmtMoney(b.fixedSpent)) + '</span>' +
          '<span class="stat-note">' + (b.budget > 0 ? pct((b.fixedSpent / b.budget) * 100) + ' من الميزانية' : 'سكن وتحويلات وغيرها') + '</span>' +
        '</div>' +
      '</div>' +
      goalCard() +
      '<div class="section">' +
        '<div class="section-head"><h2 class="h-section">آخر الحركات</h2>' +
          (recent.length ? '<button type="button" class="link" data-act="log">الكل</button>' : '') + '</div>' +
        recentHtml +
      '</div>' +
      '<div class="fab-spacer"></div>' +
      '</section>';
  }

  function rowExpense(e) {
    return '<button type="button" class="row" data-act="edit-expense" data-id="' + e.id + '">' +
      '<span class="row-ico">' + iconFor(e.category) + '</span>' +
      '<span class="row-main"><span class="row-title">' + escapeHtml(e.category) + '</span>' +
      '<span class="row-sub">' + escapeHtml(e.note || dateLabel(e.date)) + '</span></span>' +
      '<span class="row-amt">' + num(fmtMoney(e.amount)) + '</span>' +
      '</button>';
  }

  /* ---------------- add ---------------- */

  function screenAdd() {
    if (!ui.addCat) ui.addCat = state.categories[0] ? state.categories[0].name : null;
    var chips = state.categories.map(function (c) {
      return '<button type="button" class="chip" data-act="pick-cat" data-cat="' + escapeHtml(c.name) + '" aria-pressed="' +
        (c.name === ui.addCat ? 'true' : 'false') + '">' + iconFor(c.name) + '<span>' + escapeHtml(c.name) + '</span></button>';
    }).join('') + '<button type="button" class="chip add" data-act="new-cat">' + ICONS.plus + '<span>فئة</span></button>';

    var amountText = ui.addAmount ? fmtMoney(parseFloat(ui.addAmount) || 0) : '0';
    var dateText = ui.addDate === todayISO() ? 'النهارده' : dateLabel(ui.addDate).split(' · ').pop();

    return '<section class="screen add-screen">' +
      '<div class="amount-display">' +
        '<span class="amount-value' + (ui.addAmount ? '' : ' idle') + '">' + num(amountText) + '</span>' +
        '<span class="amount-cur">ج.م</span>' +
      '</div>' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="add-meta">' +
        '<button type="button" class="meta-btn" data-act="pick-date">' + ICONS.cal + '<span>' + escapeHtml(dateText) + '</span></button>' +
        '<button type="button" class="meta-btn" data-filled="' + (ui.addNote ? 'true' : 'false') + '" data-act="edit-note">' + ICONS.note +
          '<span>' + escapeHtml(ui.addNote || 'ملاحظة') + '</span></button>' +
      '</div>' +
      '<div class="keypad">' +
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map(function (k) {
          if (k === 'del') {
            return '<button type="button" class="key" data-act="key" data-key="del" aria-label="مسح">' +
              '<svg viewBox="0 0 24 24" fill="none"><path d="M9 5h9.5A1.5 1.5 0 0 1 20 6.5v11a1.5 1.5 0 0 1-1.5 1.5H9l-5.5-7L9 5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="m11 9.5 5 5M16 9.5l-5 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button>';
          }
          if (k === '.') return '<button type="button" class="key" data-act="key" data-key="." aria-label="فاصلة عشرية">.</button>';
          return '<button type="button" class="key" data-act="key" data-key="' + k + '">' + k + '</button>';
        }).join('') +
      '</div>' +
      '<button type="button" class="btn btn-primary btn-block save-btn" data-act="save-expense"' +
        (parseAmount(ui.addAmount) > 0 ? '' : ' disabled') + '>سجّل المصروف</button>' +
      '</section>';
  }

  /* ---------------- log ---------------- */

  function screenLog() {
    var key = ui.logMonth;
    var all = expensesOfMonth(key);
    var list = all.slice();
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

    var body;
    if (!list.length) {
      body = '<div class="empty"><div class="empty-ico">' + ICONS.wallet + '</div>' +
        '<div class="empty-title">' + (ui.search.trim() ? 'مفيش نتائج' : 'مفيش مصاريف في ' + monthLabel(key)) + '</div>' +
        '<div class="empty-text">' + (ui.search.trim() ? 'جرّب كلمة تانية.' : 'ابدأ من زر + تحت.') + '</div></div>';
    } else {
      var groups = [], byDate = {};
      list.forEach(function (e) {
        if (!byDate[e.date]) { byDate[e.date] = []; groups.push(e.date); }
        byDate[e.date].push(e);
      });
      body = groups.map(function (date) {
        var items = byDate[date];
        return '<div class="day-label"><span>' + escapeHtml(dateLabel(date)) + '</span>' +
          '<b>' + num(fmtMoney(sum(items))) + ' ج.م</b></div>' +
          '<div class="list">' + items.map(rowExpense).join('') + '</div>';
      }).join('');
    }

    return '<section class="screen">' +
      '<div class="month-nav">' +
        '<button type="button" class="nav-btn" data-act="month" data-scope="log" data-delta="1" aria-label="الشهر التالي">' + ICONS.back + '</button>' +
        '<button type="button" class="month-name" data-act="month-today" data-scope="log">' + monthLabel(key) + '</button>' +
        '<button type="button" class="nav-btn" data-act="month" data-scope="log" data-delta="-1" aria-label="الشهر السابق">' +
          '<svg viewBox="0 0 24 24" fill="none"><path d="m10 6 6 6-6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '</div>' +
      '<div class="card tight" style="display:flex;justify-content:space-between;align-items:center">' +
        '<span class="eyebrow">إجمالي الشهر</span>' +
        '<span class="num" style="font-size:17px;font-weight:600">' + num(fmtMoney(sum(all))) + ' ج.م</span>' +
      '</div>' +
      '<input class="input" type="search" placeholder="دوّر على مصروف…" value="' + escapeHtml(ui.search) + '" data-role="search" aria-label="بحث">' +
      '<p class="hint" style="margin:0">لمس أي حركة تعدّل مبلغها أو تاريخها أو فئتها.</p>' +
      body +
      '</section>';
  }

  /* ---------------- insights ---------------- */

  function screenInsights() {
    var key = ui.insMonth;
    var b = budgetState(key);
    var cats = byCategory(b.list);
    var total = b.spent;

    // six month bars ending at key
    var months = [];
    for (var i = 5; i >= 0; i--) months.push(shiftMonth(key, -i));
    var totals = months.map(function (m) { return sum(expensesOfMonth(m)); });
    var maxTotal = Math.max.apply(null, totals.concat([1]));
    var bars = months.map(function (m, idx) {
      var v = totals[idx];
      var h = v > 0 ? Math.max(6, Math.round((v / maxTotal) * 84)) : 4;
      return '<div class="spark-col' + (m === key ? ' is-current' : '') + (v > 0 ? '' : ' is-empty') + '">' +
        '<div class="spark-bar" style="height:' + h + 'px"></div>' +
        '<span class="spark-label">' + escapeHtml(monthShort(m)) + '</span></div>';
    }).join('');

    var biggest = b.list.slice().sort(function (a, c) { return c.amount - a.amount; })[0];
    var wants = sum(b.list.filter(function (e) { return isWant(e.category); }));
    var needs = total - wants;

    var catRows = cats.map(function (c) {
      var share = total > 0 ? (c.total / total) * 100 : 0;
      var cb = catBudget(c.name);
      var line = '';
      var cls = '';
      if (cb > 0) {
        var used = (c.total / cb) * 100;
        cls = c.total > cb ? 'over' : (used > 85 ? 'warn' : '');
        line = '<div class="budget-line"><span>' + pct(used) + ' من ميزانية ' + num(fmtMoney(cb)) + '</span>' +
          '<span>' + (c.total > cb ? 'فاتت بـ' + num(fmtMoney(c.total - cb)) + ' ج.م' : 'باقي ' + num(fmtMoney(cb - c.total)) + ' ج.م') + '</span></div>';
      }
      return '<div class="bar-row">' +
        '<div class="bar-top"><span>' + escapeHtml(c.name) + '</span>' +
        '<span><span class="amt">' + num(fmtMoney(c.total)) + ' ج.م</span>' +
          (cb > 0 ? '' : ' <span class="pc">' + pct(share) + '</span>') + '</span></div>' +
        '<div class="bar-track"><div class="bar-fill ' + (cb > 0 ? cls : 'dim') + '" style="width:' +
          Math.max(2, cb > 0 ? Math.min(100, (c.total / cb) * 100) : share).toFixed(1) + '%"></div></div>' +
        line + '</div>';
    }).join('');

    var projection = b.isCurrent && b.spent > 0
      ? '<div class="card"><div class="section-head" style="padding:0"><span class="eyebrow">توقع آخر الشهر</span>' +
        '<span class="num" style="font-weight:600">' + money0(b.projection) + '</span></div>' +
        '<p class="hint" style="margin-top:6px">لو كملت بنفس المعدل اليومي (' + money0(b.spent / Math.max(1, b.today)) + '). ده توقع مش وعد.</p></div>'
      : '';

    var needsPct = total > 0 ? (needs / total) * 100 : 0;
    var wantsPct = total > 0 ? (wants / total) * 100 : 0;
    var split = total > 0
      ? '<div class="card"><div class="section-head" style="padding:0"><span class="h-section">احتياجات مقابل رغبات</span>' +
          '<span class="eyebrow">رغباتك ' + pct(wantsPct) + ' من الشهر</span></div>' +
        '<div class="split-bar">' +
          (needsPct > 0 ? '<div class="seg needs" style="width:' + needsPct.toFixed(1) + '%"></div>' : '') +
          (wantsPct > 0 ? '<div class="seg wants" style="width:' + wantsPct.toFixed(1) + '%"></div>' : '') +
        '</div>' +
        '<div class="split-legend"><span><i class="dot needs"></i>احتياجات</span>' +
          '<span class="v">' + num(fmtMoney(needs)) + ' ج.م · ' + pct(needsPct) + '</span></div>' +
        '<div class="split-legend" style="margin-top:6px"><span><i class="dot wants"></i>رغبات</span>' +
          '<span class="v">' + num(fmtMoney(wants)) + ' ج.م · ' + pct(wantsPct) + '</span></div></div>'
      : '';

    var body = total === 0
      ? '<div class="empty"><div class="empty-ico">' + ICONS.chart + '</div>' +
        '<div class="empty-title">مفيش بيانات في ' + monthLabel(key) + '</div>' +
        '<div class="empty-text">سجّل مصاريف الشهر وهتلاقي هنا تحليل كامل: الفئات، الميزانية، والتوقع.</div></div>'
      : '<div class="stat-grid">' +
          '<div class="stat"><span class="eyebrow">متوسط اليوم</span><span class="stat-value">' + num(fmtMoney0(b.spent / Math.max(1, b.today))) + '</span>' +
            '<span class="stat-note">على مدى ' + num(b.today) + ' يوم</span></div>' +
          '<div class="stat"><span class="eyebrow">أكبر مصروف</span><span class="stat-value">' + num(fmtMoney0(biggest.amount)) + '</span>' +
            '<span class="stat-note">' + escapeHtml(biggest.category) + '</span></div>' +
        '</div>' +
        projection +
        '<div class="card"><div class="section-head" style="padding:0"><span class="h-section">فلوسك راحت فين</span>' +
          '<span class="eyebrow">' + num(b.list.length) + ' حركة</span></div>' +
          '<div class="bars" style="margin-top:12px">' + catRows + '</div></div>' +
        split;

    return '<section class="screen">' +
      '<div class="month-nav">' +
        '<button type="button" class="nav-btn" data-act="month" data-scope="ins" data-delta="1" aria-label="الشهر التالي">' + ICONS.back + '</button>' +
        '<button type="button" class="month-name" data-act="month-today" data-scope="ins">' + monthLabel(key) + '</button>' +
        '<button type="button" class="nav-btn" data-act="month" data-scope="ins" data-delta="-1" aria-label="الشهر السابق">' +
          '<svg viewBox="0 0 24 24" fill="none"><path d="m10 6 6 6-6 6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      '</div>' +
      '<div class="card tight"><div class="section-head" style="padding:0"><span class="eyebrow">آخر ٦ شهور</span>' +
        '<span class="num" style="font-weight:600">' + num(fmtMoney(total)) + ' ج.م</span></div>' +
        '<div class="spark">' + bars + '</div></div>' +
      body +
      '<div class="fab-spacer"></div>' +
      '</section>';
  }

  /* ---------------- debts ---------------- */

  function screenDebts() {
    var groups = personGroups();
    var owed = totalOwed();
    var monthly = Number(state.settings.repayMonthly) || 0;
    var plan = owed > 0 && monthly <= 0
      ? '<button type="button" class="link" data-act="edit-repay" style="padding:0">حدد مبلغ شهري للسداد وشوف هتخلص امتى</button>'
      : '';

    var list = groups.length
      ? '<div class="list">' + groups.map(function (g) {
          var open = g.remaining > 0.004;
          return '<button type="button" class="debt-row" data-act="person" data-person="' + escapeHtml(g.name) + '">' +
            '<span class="avatar' + (open ? '' : ' done') + '">' + escapeHtml(g.name.slice(0, 1)) + '</span>' +
            '<span class="row-main"><span class="row-title">' + escapeHtml(g.name) + '</span>' +
            '<span class="row-sub">' + (open
              ? 'استلفت ' + num(fmtMoney(g.total)) + ' · دفعت ' + num(fmtMoney(g.paid))
              : 'مسدد · ' + escapeHtml(dateLabel(g.last))) + '</span></span>' +
            '<span class="row-amt' + (open ? '' : ' muted') + '">' + num(fmtMoney(open ? g.remaining : 0)) + '</span>' +
            '</button>';
        }).join('') + '</div>'
      : '<div class="empty"><div class="empty-ico">' + ICONS.wallet + '</div>' +
        '<div class="empty-title">مفيش ديون</div>' +
        '<div class="empty-text">لو استلفت من حد، سجّله هنا وتعرف المتبقي لكل واحد وإمتى تخلص.</div></div>';

    return '<section class="screen">' +
      '<div class="debt-hero">' +
        '<div><span class="eyebrow">إجمالي اللي عليك</span>' +
          '<div class="amount">' + num(fmtMoney(owed)) + ' <span class="cur" style="font-size:14px;color:var(--muted)">ج.م</span></div>' +
          plan + '</div>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="add-debt">' + ICONS.plus + 'دين جديد</button>' +
      '</div>' +
      list +
      planCard(owed, monthly) +
      (state.debts.length
        ? '<p class="hint" style="text-align:center">كل دفعة بتتسجل في المصاريف تحت فئة «' + escapeHtml(DEBT_CAT) + '»، فبتتحسب في اللي صرفته.</p>'
        : '') +
      '<div class="fab-spacer"></div>' +
      '</section>';
  }

  function planCard(owed, monthly) {
    var paid = state.debts.reduce(function (a, d) { return a + debtPaid(d); }, 0);
    var total = state.debts.reduce(function (a, d) { return a + d.amount; }, 0);
    if (!state.debts.length) return '';
    var pctPaid = total > 0 ? (paid / total) * 100 : 0;
    var months = monthly > 0 ? Math.ceil(owed / monthly) : 0;
    var eta = '';
    if (owed > 0 && months > 0) {
      var end = new Date();
      end.setMonth(end.getMonth() + months);
      eta = 'لو التزمت بـ' + money0(monthly) + ' في الشهر، تخلص حوالي ' + MONTHS[end.getMonth()] + ' ' + end.getFullYear() + '.';
    } else if (owed <= 0) {
      eta = 'مفيش ديون مفتوحة. تمام.';
    } else {
      eta = 'حدد مبلغ السداد الشهري عشان أحسبلك تاريخ الخلاص.';
    }
    return '<div class="card">' +
      '<div class="section-head" style="padding:0"><span class="h-section">خطة السداد</span>' +
        '<span class="eyebrow">سددت ' + pct(pctPaid) + ' من إجمالي ديونك</span></div>' +
      '<div class="meter" style="margin-top:12px"><div class="meter-fill" style="width:' + Math.max(0, Math.min(100, pctPaid)).toFixed(1) + '%"></div></div>' +
      '<div class="meter-legend"><span>سددت ' + money0(paid) + '</span><span>من ' + money0(total) + '</span></div>' +
      '<p class="hint" style="margin-top:10px">' + eta + '</p>' +
      (owed > 0 ? '<button type="button" class="btn btn-ghost btn-block" data-act="edit-repay" style="margin-top:10px">' +
        (monthly > 0 ? 'غيّر مبلغ السداد الشهري' : 'حدد مبلغ السداد الشهري') + '</button>' : '') +
      '</div>';
  }

  /* ---------------- loans (فلوس ليا) ---------------- */

  function screenLoans() {
    var groups = loanGroups();
    var owed = totalLoanRemaining();
    var monthly = Number(state.settings.collectMonthly) || 0;
    var plan = owed > 0 && monthly <= 0
      ? '<button type="button" class="link" data-act="edit-collect" style="padding:0">حدد مبلغ شهري للتحصيل وشوف هتخلص امتى</button>'
      : '';

    var list = groups.length
      ? '<div class="list">' + groups.map(function (g) {
          var open = g.remaining > 0.004;
          return '<button type="button" class="debt-row" data-act="loan-person" data-person="' + escapeHtml(g.name) + '">' +
            '<span class="avatar' + (open ? '' : ' done') + '">' + escapeHtml(g.name.slice(0, 1)) + '</span>' +
            '<span class="row-main"><span class="row-title">' + escapeHtml(g.name) + '</span>' +
            '<span class="row-sub">' + (open
              ? 'سلّفت ' + num(fmtMoney(g.total)) + ' · استلمت ' + num(fmtMoney(g.received))
              : 'اتحصّل · ' + escapeHtml(dateLabel(g.last))) + '</span></span>' +
            '<span class="row-amt' + (open ? '' : ' muted') + '">' + num(fmtMoney(open ? g.remaining : 0)) + '</span>' +
            '</button>';
        }).join('') + '</div>'
      : '<div class="empty"><div class="empty-ico">' + ICONS.collect + '</div>' +
        '<div class="empty-title">مفيش فلوس ليك</div>' +
        '<div class="empty-text">لو سلّفت حد فلوس، سجّلها هنا وتعرف مين لسه مدينك وكام.</div></div>';

    return '<section class="screen">' +
      '<div class="debt-hero">' +
        '<div><span class="eyebrow">إجمالي اللي ليك</span>' +
          '<div class="amount">' + num(fmtMoney(owed)) + ' <span class="cur" style="font-size:14px;color:var(--muted)">ج.م</span></div>' +
          plan + '</div>' +
        '<button type="button" class="btn btn-ghost btn-sm" data-act="add-loan">' + ICONS.plus + 'جديد</button>' +
      '</div>' +
      list +
      loanPlanCard(owed, monthly) +
      (state.loans.length
        ? '<p class="hint" style="text-align:center">الفلوس اللي بتستلمها بترجعلك، مش مصروف، فمش بتتحسب في مصاريف الشهر.</p>'
        : '') +
      '<div class="fab-spacer"></div>' +
      '</section>';
  }

  function loanPlanCard(owed, monthly) {
    var received = (state.loans || []).reduce(function (a, l) { return a + loanReceived(l); }, 0);
    var total = (state.loans || []).reduce(function (a, l) { return a + l.amount; }, 0);
    if (!state.loans || !state.loans.length) return '';
    var pctReceived = total > 0 ? (received / total) * 100 : 0;
    var months = monthly > 0 ? Math.ceil(owed / monthly) : 0;
    var eta = '';
    if (owed > 0 && months > 0) {
      var end = new Date();
      end.setMonth(end.getMonth() + months);
      eta = 'لو استلمت ' + money0(monthly) + ' في الشهر، تخلص حوالي ' + MONTHS[end.getMonth()] + ' ' + end.getFullYear() + '.';
    } else if (owed <= 0) {
      eta = 'كل الفلوس رجعت. تمام.';
    } else {
      eta = 'حدد مبلغ التحصيل الشهري عشان أحسبلك تاريخ الخلاص.';
    }
    return '<div class="card">' +
      '<div class="section-head" style="padding:0"><span class="h-section">خطة التحصيل</span>' +
        '<span class="eyebrow">استلمت ' + pct(pctReceived) + ' من إجمالي اللي ليك</span></div>' +
      '<div class="meter" style="margin-top:12px"><div class="meter-fill" style="width:' + Math.max(0, Math.min(100, pctReceived)).toFixed(1) + '%"></div></div>' +
      '<div class="meter-legend"><span>استلمت ' + money0(received) + '</span><span>من ' + money0(total) + '</span></div>' +
      '<p class="hint" style="margin-top:10px">' + eta + '</p>' +
      (owed > 0 ? '<button type="button" class="btn btn-ghost btn-block" data-act="edit-collect" style="margin-top:10px">' +
        (monthly > 0 ? 'غيّر مبلغ التحصيل الشهري' : 'حدد مبلغ التحصيل الشهري') + '</button>' : '') +
      '</div>';
  }

  /* ---------------- recurring sheet ---------------- */

  function sheetRecurring() {
    var list = state.recurring || [];
    var rows = list.length ? list.map(function (r) {
      var nx = nextRecurringDate(r);
      return '<div class="setting-row" style="padding-inline:0">' +
        '<span class="row-ico">' + iconFor(r.category) + '</span>' +
        '<span class="row-main"><span class="row-title">' + escapeHtml(r.name) + '</span>' +
        '<span class="row-sub">' + moneyPlain(r.amount) + ' · يوم ' + num(r.day) + (r.active ? ' · الجاي ' + escapeHtml(dateLabel(nx.iso)) : ' · موقوف مؤقتًا') + '</span>' +
        '</span>' +
        '<button type="button" class="pill-toggle" data-act="rec-toggle" data-id="' + r.id + '" aria-pressed="' + (r.active ? 'true' : 'false') + '">' + (r.active ? 'شغال' : 'موقوف') + '</button>' +
        '<button type="button" class="icon-btn" data-act="rec-del" data-id="' + r.id + '" aria-label="حذف">' + ICONS.trash + '</button>' +
        '</div>';
    }).join('') : '<p class="hint">مفيش مصاريف متكررة. ضيف السكن أو النت أو الموبايل مرة واحدة، وهيتسجلوا لوحدهم كل شهر.</p>';

    openSheet('المصاريف المتكررة',
      '<p class="hint">بتتسجل لوحدها في يومها، ومرة واحدة بس في الشهر حتى لو فتحت التطبيق متأخر أو من جهاز تاني.</p>' +
      '<div class="list">' + rows + '</div>' +
      '<div class="card tight" style="display:flex;justify-content:space-between;align-items:center">' +
        '<span class="eyebrow">إجمالي المتكرر في الشهر</span>' +
        '<span class="num" style="font-weight:600">' + money0(recurringMonthlyTotal()) + '</span></div>' +
      '<button type="button" class="btn btn-primary btn-block" data-act="add-rec">' + ICONS.plus + ' متكرر جديد</button>');
  }

  function sheetAddRec() {
    var cat = ui.recCat || (state.categories[0] && state.categories[0].name);
    var chips = state.categories.map(function (c) {
      return '<button type="button" class="chip" data-act="rec-cat" data-cat="' + escapeHtml(c.name) + '" aria-pressed="' +
        (c.name === cat ? 'true' : 'false') + '">' + iconFor(c.name) + '<span>' + escapeHtml(c.name) + '</span></button>';
    }).join('');
    var start = shiftMonth(monthKey(todayISO()), 1);
    openSheet('مصروف متكرر',
      '<div class="field"><label class="label" for="rName">الاسم</label>' +
        '<input class="input" id="rName" type="text" placeholder="مثال: الإنترنت" maxlength="40" value="' + escapeHtml(ui.recName || '') + '"></div>' +
      '<div class="field"><label class="label" for="rAmount">المبلغ</label>' +
        '<input class="input" id="rAmount" type="text" inputmode="decimal" placeholder="0" value="' + escapeHtml(ui.recAmount || '') + '"></div>' +
      '<div class="field"><label class="label" for="rDay">يوم الشهر</label>' +
        '<input class="input" id="rDay" type="text" inputmode="numeric" placeholder="1" value="' + escapeHtml(String(ui.recDay || 1)) + '"></div>' +
      '<div class="field"><span class="label">الفئة</span><div class="chips">' + chips + '</div></div>' +
      '<p class="hint">أول تسجيل تلقائي: ' + escapeHtml(monthLabel(start)) + ' — لو اليوم مش موجود في الشهر، بنستخدم آخر يوم فيه.</p>' +
      '<button type="button" class="btn btn-primary btn-block" data-act="save-rec">حفظ المتكرر</button>',
      function () {
        if ($('rName')) $('rName').focus();
      });
  }

  /* ---------------- goal sheets ---------------- */

  function sheetGoal() {
    var g = state.goal || { name: '', target: 0, due: '', deposits: [] };
    openSheet('هدف ادخاري',
      '<div class="field"><label class="label" for="gName">اسم الهدف</label>' +
        '<input class="input" id="gName" type="text" placeholder="مثال: لابتوب" maxlength="40" value="' + escapeHtml(g.name) + '"></div>' +
      '<div class="field"><label class="label" for="gTarget">المبلغ المطلوب</label>' +
        '<input class="input" id="gTarget" type="text" inputmode="decimal" placeholder="0" value="' + (g.target ? escapeHtml(String(g.target)) : '') + '"></div>' +
      '<div class="field"><label class="label" for="gDue">التاريخ اللي محتاجه فيه</label>' +
        '<input class="input" id="gDue" type="date" value="' + escapeHtml(g.due) + '"></div>' +
      '<p class="hint">بنحسب المتبقي ونقولك تحوش كام في الشهر عشان توصل في الوقت.</p>' +
      '<button type="button" class="btn btn-primary btn-block" data-act="save-goal">حفظ الهدف</button>' +
      (g.target > 0 ? '<button type="button" class="btn btn-ghost btn-block" data-act="del-goal">امسح الهدف</button>' : ''),
      function () { if ($('gName')) $('gName').focus(); });
  }

  function sheetGoalAdd() {
    openSheet('حوّشت مبلغ',
      '<div class="field"><label class="label" for="gaAmount">المبلغ</label>' +
        '<input class="input" id="gaAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label class="label" for="gaDate">التاريخ</label>' +
        '<input class="input" id="gaDate" type="date" value="' + todayISO() + '"></div>' +
      '<button type="button" class="btn btn-primary btn-block" data-act="save-goal-add">سجّل التحويش</button>',
      function () { if ($('gaAmount')) $('gaAmount').focus(); });
  }

  function goalCard() {
    var g = state.goal || { target: 0, deposits: [] };
    if (!(g.target > 0)) {
      return '<div class="card goal-card">' +
        '<div class="section-head" style="padding:0"><h2 class="h-section">هدف ادخاري</h2>' +
          '<button type="button" class="link" data-act="edit-goal">حدد هدف</button></div>' +
        '<p class="hint">حدد مبلغ وتاريخ، وأنا أحسبلك تحوش كام كل شهر عشان توصل.</p>' +
        '</div>';
    }
    var saved = goalSaved();
    var left = Math.max(0, Math.round((g.target - saved) * 100) / 100);
    var pc = g.target > 0 ? Math.min(100, (saved / g.target) * 100) : 0;
    var months = monthsUntil(g.due);
    var per = months > 0 ? left / months : left;
    var line = left <= 0
      ? 'وصلت للهدف 🎉'
      : (months > 0
        ? 'محتاج تحوش ' + money0(per) + ' في الشهر على مدى ' + num(months) + ' شهر'
        : 'محتاج تحوش ' + money0(left) + ' — التاريخ قرب');
    return '<div class="card goal-card">' +
      '<div class="section-head" style="padding:0">' +
        '<div><span class="eyebrow">هدف ادخاري</span><h2 class="h-section">' + escapeHtml(g.name || 'هدفي') + '</h2></div>' +
        '<button type="button" class="link" data-act="edit-goal">تعديل</button></div>' +
      '<div class="goal-amounts"><span class="num goal-saved">' + money0(saved) + '</span>' +
        '<span class="eyebrow">من ' + money0(g.target) + (g.due ? ' · ' + escapeHtml(dateLabel(g.due)) : '') + '</span></div>' +
      '<div class="meter" style="margin-top:10px"><div class="meter-fill" style="width:' + pc.toFixed(1) + '%"></div></div>' +
      '<div class="meter-legend"><span>المتبقي ' + money0(left) + '</span><span>' + pct(pc) + '</span></div>' +
      '<p class="hint" style="margin-top:8px">' + line + '</p>' +
      '<button type="button" class="btn btn-ghost btn-block" data-act="goal-add" style="margin-top:10px">حوّشت مبلغ</button>' +
      '</div>';
  }

  /* ---------------- settings ---------------- */

  function screenSettings() {
    var b = monthBudget();
    var monthly = Number(state.settings.repayMonthly) || 0;
    var collectMonthly = Number(state.settings.collectMonthly) || 0;
    var catCount = Object.keys(state.settings.catBudgets || {}).length;
    var backup = null;
    try { backup = JSON.parse(localStorage.getItem('masareefy.backup') || 'null'); } catch (e) { backup = null; }

    return '<section class="screen">' +
      '<div class="list">' +
        '<button type="button" class="setting-row" data-act="edit-budget">' +
          '<span><span class="t">ميزانية الشهر</span><br><span class="s">إجمالي اللي تحب تصرفه في الشهر</span></span>' +
          '<span class="v">' + (b > 0 ? num(fmtMoney(b)) + ' ج.م' : 'مش محددة') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="edit-cat-budgets">' +
          '<span><span class="t">ميزانية الفئات</span><br><span class="s">تقسيم الميزانية على الفئات</span></span>' +
          '<span class="v">' + (catCount ? num(catCount) + ' فئة' : 'مش محددة') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="edit-repay">' +
          '<span><span class="t">مبلغ السداد الشهري</span><br><span class="s">لحساب مدة سداد الديون</span></span>' +
          '<span class="v">' + (monthly > 0 ? num(fmtMoney(monthly)) + ' ج.م' : 'مش محدد') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="edit-collect">' +
          '<span><span class="t">مبلغ التحصيل الشهري</span><br><span class="s">لحساب مدة تحصيل الفلوس اللي ليك</span></span>' +
          '<span class="v">' + (collectMonthly > 0 ? num(fmtMoney(collectMonthly)) + ' ج.م' : 'مش محدد') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="manage-recurring">' +
          '<span><span class="t">المصاريف المتكررة</span><br><span class="s">سكن، نت، موبايل — بتتسجل لوحدها كل شهر</span></span>' +
          '<span class="v">' + (activeRecurring().length ? num(activeRecurring().length) + ' شغال' : 'مفيش') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="edit-goal">' +
          '<span><span class="t">الهدف الادخاري</span><br><span class="s">مبلغ وتاريخ، وتحوش كام في الشهر</span></span>' +
          '<span class="v">' + ((state.goal && state.goal.target > 0) ? money0(goalSaved()) : 'مش محدد') + '</span></button>' +
        '<button type="button" class="setting-row" data-act="manage-cats">' +
          '<span><span class="t">الفئات</span><br><span class="s">إضافة، حذف، ثابت/متغير، احتياج/رغبة</span></span>' +
          '<span class="v">' + num(state.categories.length) + '</span></button>' +
      '</div>' +
      '<div class="list">' +
        '<button type="button" class="setting-row" data-act="export-expenses">' +
          '<span><span class="t">تصدير المصاريف</span><br><span class="s">ملف CSV يفتح في إكسل</span></span>' +
          '<span class="v">CSV</span></button>' +
        '<button type="button" class="setting-row" data-act="import-csv">' +
          '<span><span class="t">استيراد مصاريف</span><br><span class="s">من ملف CSV</span></span>' +
          '<span class="v">CSV</span></button>' +
        '<button type="button" class="setting-row" data-act="export-debts">' +
          '<span><span class="t">تصدير الديون</span><br><span class="s">دين ودفعة لكل سطر</span></span>' +
          '<span class="v">CSV</span></button>' +
        '<button type="button" class="setting-row" data-act="export-loans">' +
          '<span><span class="t">تصدير فلوس ليا</span><br><span class="s">فلوس وتحصيل لكل سطر</span></span>' +
          '<span class="v">CSV</span></button>' +
        '<button type="button" class="setting-row" data-act="restore-backup">' +
          '<span><span class="t">نسخة احتياطية تلقائية</span><br><span class="s">' +
            (backup ? 'آخر نسخة ' + escapeHtml(dateLabel(String(backup.date || '').slice(0, 10))) : 'لسه مفيش نسخة') + '</span></span>' +
          '<span class="v">استرجاع</span></button>' +
      '</div>' +
      '<div class="list">' +
        '<button type="button" class="setting-row danger" data-act="wipe">' +
          '<span><span class="t">مسح كل البيانات</span><br><span class="s">مش بترجع</span></span></button>' +
      '</div>' +
      '<p class="hint" style="text-align:center;margin-top:4px">بياناتك محفوظة على جهازك بس، ومفيش سيرفر.</p>' +
      '</section>';
  }

  /* ============================================================
     sheets
     ============================================================ */

  function sheetEditExpense(id) {
    var e = state.expenses.filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    var chips = state.categories.map(function (c) {
      return '<button type="button" class="chip" data-act="edit-cat" data-cat="' + escapeHtml(c.name) + '" aria-pressed="' +
        (c.name === e.category ? 'true' : 'false') + '">' + iconFor(c.name) + '<span>' + escapeHtml(c.name) + '</span></button>';
    }).join('');
    openSheet('تعديل مصروف',
      '<div class="field"><label class="label" for="eAmount">المبلغ</label>' +
        '<input class="input" id="eAmount" type="text" inputmode="decimal" value="' + fmtMoney(e.amount) + '"></div>' +
      '<div class="chips" id="eChips">' + chips + '</div>' +
      '<div class="field"><label class="label" for="eDate">التاريخ</label>' +
        '<input class="input" id="eDate" type="date" value="' + e.date + '">' +
        '<span class="hint" id="eDateLine">' + escapeHtml(dateLabel(e.date)) + '</span></div>' +
      '<div class="field"><label class="label" for="eNote">ملاحظة</label>' +
        '<input class="input" id="eNote" type="text" value="' + escapeHtml(e.note) + '" placeholder="اختياري"></div>' +
      '<button type="button" class="btn btn-primary btn-block" data-act="save-edit" data-id="' + e.id + '">حفظ</button>' +
      '<button type="button" class="btn btn-danger btn-block" data-act="delete-expense" data-id="' + e.id + '">حذف المصروف</button>',
      function () {
        var picked = e.category;
        Array.prototype.forEach.call(document.querySelectorAll('#eChips .chip'), function (b) {
          b.addEventListener('click', function () {
            picked = b.getAttribute('data-cat');
            Array.prototype.forEach.call(document.querySelectorAll('#eChips .chip'), function (x) {
              x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
            });
          });
        });
        $('eDate').addEventListener('change', function () {
          $('eDateLine').textContent = dateLabel($('eDate').value);
        });
        $('sheet').dataset.cat = picked;
        $('eChips').addEventListener('click', function () {
          $('sheet').dataset.cat = picked;
        });
      });
  }

  function sheetDate(current, onPick) {
    openSheet('التاريخ',
      '<div class="list">' +
        [['0', 'النهارده'], ['-1', 'امبارح'], ['-2', 'قبل امبارح']].map(function (p) {
          return '<button type="button" class="setting-row" data-quick="' + p[0] + '">' +
            '<span class="t">' + p[1] + '</span><span class="v">' + escapeHtml(dateLabel(isoAddDays(todayISO(), Number(p[0]))).split(' · ').pop()) + '</span></button>';
        }).join('') +
      '</div>' +
      '<div class="field"><label class="label" for="qDate">أو اختار تاريخ</label>' +
        '<input class="input" id="qDate" type="date" value="' + current + '"></div>',
      function () {
        Array.prototype.forEach.call(document.querySelectorAll('[data-quick]'), function (b) {
          b.addEventListener('click', function () {
            onPick(isoAddDays(todayISO(), Number(b.getAttribute('data-quick'))));
            closeSheet();
          });
        });
        $('qDate').addEventListener('change', function () {
          if ($('qDate').value) { onPick($('qDate').value); closeSheet(); }
        });
      });
  }

  function sheetNumber(title, label, value, hint, onSave) {
    openSheet(title,
      '<div class="field"><label class="label" for="nValue">' + label + '</label>' +
        '<input class="input" id="nValue" type="text" inputmode="decimal" value="' + (value ? fmtMoney(value) : '') + '" placeholder="0"></div>' +
      (hint ? '<p class="hint">' + hint + '</p>' : '') +
      '<button type="button" class="btn btn-primary btn-block" id="nSave">حفظ</button>',
      function () {
        $('nValue').focus();
        $('nSave').addEventListener('click', function () {
          var v = parseAmount($('nValue').value);
          onSave(isFinite(v) && v > 0 ? Math.round(v * 100) / 100 : 0);
          closeSheet();
        });
        $('nValue').addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter') $('nSave').click();
        });
      });
  }

  function sheetCatBudgets() {
    var rows = state.categories.map(function (c) {
      return '<div class="field"><label class="label" for="cb-' + escapeHtml(c.name) + '">' + escapeHtml(c.name) + '</label>' +
        '<input class="input" data-catbudget="' + escapeHtml(c.name) + '" id="cb-' + escapeHtml(c.name) + '" type="text" inputmode="decimal" ' +
        'value="' + (catBudget(c.name) ? fmtMoney(catBudget(c.name)) : '') + '" placeholder="0"></div>';
    }).join('');
    openSheet('ميزانية الفئات',
      '<p class="hint">قسّم ميزانية الشهر على الفئات. سيبه فاضي لأي فئة مش عايز تحددلها سقف.</p>' +
      rows +
      '<button type="button" class="btn btn-primary btn-block" id="cbSave">حفظ</button>',
      function () {
        $('cbSave').addEventListener('click', function () {
          var map = {};
          Array.prototype.forEach.call(document.querySelectorAll('[data-catbudget]'), function (inp) {
            var v = parseAmount(inp.value);
            if (isFinite(v) && v > 0) map[inp.getAttribute('data-catbudget')] = Math.round(v * 100) / 100;
          });
          state.settings.catBudgets = map;
          saveState();
          closeSheet();
          toast('اتحفظت ميزانية الفئات');
          render();
        });
      });
  }

  function sheetManageCats() {
    var rows = state.categories.map(function (c) {
      var fixed = isFixed(c.name), want = isWant(c.name);
      return '<div class="setting-row" style="padding-inline:0">' +
        '<span class="row-ico">' + iconFor(c.name) + '</span>' +
        '<span class="row-main"><span class="row-title">' + escapeHtml(c.name) + '</span></span>' +
        '<button type="button" class="pill-toggle" data-toggle-fixed="' + escapeHtml(c.name) + '" aria-pressed="' + (fixed ? 'true' : 'false') + '">' + (fixed ? 'ثابت' : 'متغير') + '</button>' +
        '<button type="button" class="pill-toggle" data-toggle-want="' + escapeHtml(c.name) + '" aria-pressed="' + (want ? 'true' : 'false') + '">' + (want ? 'رغبة' : 'احتياج') + '</button>' +
        (c.custom ? '<button type="button" class="icon-btn" data-del-cat="' + escapeHtml(c.name) + '" aria-label="حذف">' + ICONS.trash + '</button>' : '') +
        '</div>';
    }).join('');

    openSheet('الفئات',
      '<div>' + rows + '</div>' +
      '<div class="field"><label class="label" for="newCat">فئة جديدة</label>' +
        '<input class="input" id="newCat" type="text" placeholder="مثال: هدايا" maxlength="24"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="addCatBtn">ضيف الفئة</button>',
      function () {
        Array.prototype.forEach.call(document.querySelectorAll('[data-toggle-fixed]'), function (b) {
          b.addEventListener('click', function () {
            var n = b.getAttribute('data-toggle-fixed');
            var arr = state.settings.fixed || [];
            state.settings.fixed = arr.indexOf(n) >= 0 ? arr.filter(function (x) { return x !== n; }) : arr.concat([n]);
            saveState();
            sheetManageCats();
            render();
          });
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-toggle-want]'), function (b) {
          b.addEventListener('click', function () {
            var n = b.getAttribute('data-toggle-want');
            var arr = state.settings.wants || [];
            state.settings.wants = arr.indexOf(n) >= 0 ? arr.filter(function (x) { return x !== n; }) : arr.concat([n]);
            saveState();
            sheetManageCats();
            render();
          });
        });
        Array.prototype.forEach.call(document.querySelectorAll('[data-del-cat]'), function (b) {
          b.addEventListener('click', function () {
            var n = b.getAttribute('data-del-cat');
            var used = state.expenses.filter(function (e) { return e.category === n; }).length;
            openSheet('حذف «' + n + '»؟',
              '<p class="hint">' + (used ? 'فيها ' + used + ' مصروف وهيتنقلوا لفئة «تانية».' : 'مفيش مصاريف فيها.') + '</p>' +
              '<button type="button" class="btn btn-danger btn-block" id="delCatOk">احذف</button>' +
              '<button type="button" class="btn btn-ghost btn-block" data-act="close-sheet">إلغاء</button>',
              function () {
                $('delCatOk').addEventListener('click', function () {
                  state.categories = state.categories.filter(function (c) { return c.name !== n; });
                  state.expenses.forEach(function (e) { if (e.category === n) e.category = 'تانية'; });
                  if (state.settings.catBudgets) delete state.settings.catBudgets[n];
                  saveState();
                  closeSheet();
                  render();
                });
              });
          });
        });
        $('addCatBtn').addEventListener('click', function () {
          var name = $('newCat').value.trim().replace(/\s+/g, ' ');
          if (!name) { toast('اكتب اسم الفئة', null, true); return; }
          if (state.categories.some(function (c) { return c.name === name; })) { toast('الفئة موجودة', null, true); return; }
          state.categories.push({ name: name, icon: 'tag', custom: true });
          saveState();
          ui.addCat = name;
          closeSheet();
          toast('اتضافت: ' + name);
          render();
        });
      });
  }

  function sheetPerson(name) {
    var g = personGroups().filter(function (x) { return x.name === name; })[0];
    if (!g) return;
    var cards = g.debts.slice().sort(function (a, b) {
      return a.date === b.date ? (b.createdAt || 0) - (a.createdAt || 0) : (a.date < b.date ? 1 : -1);
    }).map(function (d) {
      var rem = debtRemaining(d), paid = debtPaid(d);
      var pays = (d.payments || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(function (p) {
        return '<div class="pay-row"><span>' + escapeHtml(dateLabel(p.date)) + (p.note ? ' · ' + escapeHtml(p.note) : '') + '</span>' +
          '<span class="amt">' + num(fmtMoney(p.amount)) + '</span></div>';
      }).join('');
      return '<div class="debt-card">' +
        '<div class="debt-card-head"><div><div class="debt-card-amt">' + num(fmtMoney(d.amount)) + ' ج.م</div>' +
        '<div class="debt-card-meta">' + escapeHtml(dateLabel(d.date)) + (d.note ? ' · ' + escapeHtml(d.note) : '') + '</div></div>' +
        '<div class="debt-remaining"><span class="k">متبقي</span><b>' + num(fmtMoney(rem)) + '</b></div></div>' +
        (paid > 0 ? '<div class="hint">دفعت ' + num(fmtMoney(paid)) + ' ج.م</div>' : '') +
        (pays ? '<div class="pay-list">' + pays + '</div>' : '') +
        '<div class="debt-actions">' +
          (rem > 0.004
            ? '<button type="button" class="btn btn-ghost btn-sm" data-act="pay" data-id="' + d.id + '">سجّل دفعة</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-act="settle" data-id="' + d.id + '">اقفله</button>'
            : '<span class="settled-tag">تم السداد</span>') +
          '<button type="button" class="icon-btn" data-act="del-debt" data-id="' + d.id + '" aria-label="حذف">' + ICONS.trash + '</button>' +
        '</div></div>';
    }).join('');

    openSheet(name,
      '<div class="card tight" style="display:flex;justify-content:space-between;align-items:center">' +
        '<span class="eyebrow">المتبقي لـ' + escapeHtml(name) + '</span>' +
        '<span class="num" style="font-size:18px;font-weight:700">' + num(fmtMoney(Math.max(0, g.remaining))) + ' ج.م</span></div>' +
      cards +
      '<button type="button" class="btn btn-primary btn-block" data-act="add-debt" data-person="' + escapeHtml(name) + '">+ دين جديد</button>');
  }

  function sheetAddDebt(person) {
    var names = personGroups().map(function (g) { return g.name; });
    openSheet('ضيف دين',
      '<div class="field"><label class="label" for="dPerson">اسم الشخص</label>' +
        '<input class="input" id="dPerson" type="text" list="peopleList" autocomplete="off" placeholder="اكتب الاسم" value="' + escapeHtml(person || '') + '">' +
        '<datalist id="peopleList">' + names.map(function (n) { return '<option value="' + escapeHtml(n) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div class="field"><label class="label" for="dAmount">المبلغ</label>' +
        '<input class="input" id="dAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label class="label" for="dDate">التاريخ</label>' +
        '<input class="input" id="dDate" type="date" value="' + todayISO() + '"></div>' +
      '<div class="field"><label class="label" for="dNote">ملاحظة</label>' +
        '<input class="input" id="dNote" type="text" placeholder="اختياري"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="dSave">سجّل الدين</button>',
      function () {
        $('dPerson').focus();
        $('dSave').addEventListener('click', function () {
          var person = $('dPerson').value.trim().replace(/\s+/g, ' ');
          var amount = parseAmount($('dAmount').value);
          var date = $('dDate').value;
          if (!person) { toast('اكتب اسم الشخص', null, true); return; }
          if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', null, true); return; }
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', null, true); return; }
          state.debts.push({
            id: uid(), person: person, amount: Math.round(amount * 100) / 100,
            date: date, note: $('dNote').value.trim(), createdAt: Date.now(), payments: []
          });
          if (!saveState()) return;
          closeSheet();
          toast('اتسجل: ' + fmtMoney(amount) + ' ج.م لـ' + person);
          render();
          sheetPerson(person);
        });
      });
  }

  function sheetPayment(debtId) {
    var d = state.debts.filter(function (x) { return x.id === debtId; })[0];
    if (!d) return;
    var rem = debtRemaining(d);
    function add(amount, note) {
      if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', null, true); return; }
      var date = $('pDate').value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', null, true); return; }
      addDebtPayment(d, amount, date, note);
      if (!saveState()) return;
      closeSheet();
      var left = debtRemaining(d);
      toast(left > 0.004 ? 'اتسجلت · باقي ' + fmtMoney(left) + ' ج.م' : 'الدين اتقفل');
      render();
      sheetPerson(d.person);
    }
    openSheet('دفعة لـ' + d.person,
      '<p class="hint">المتبقي ' + num(fmtMoney(rem)) + ' ج.م من أصل ' + num(fmtMoney(d.amount)) + ' ج.م</p>' +
      '<p class="hint">الدفعة هتتسجل في المصاريف تحت فئة «' + escapeHtml(DEBT_CAT) + '» وهتتحسب في اللي صرفته.</p>' +
      '<div class="field"><label class="label" for="pAmount">المبلغ</label>' +
        '<input class="input" id="pAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label class="label" for="pDate">التاريخ</label>' +
        '<input class="input" id="pDate" type="date" value="' + todayISO() + '"></div>' +
      '<div class="field"><label class="label" for="pNote">ملاحظة</label>' +
        '<input class="input" id="pNote" type="text" placeholder="اختياري"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="pSave">سجّل الدفعة</button>' +
      '<button type="button" class="btn btn-ghost btn-block" id="pAll">دفعت المتبقي كله · ' + money0(rem) + '</button>',
      function () {
        $('pAmount').focus();
        $('pSave').addEventListener('click', function () { add(parseAmount($('pAmount').value), $('pNote').value.trim()); });
        $('pAll').addEventListener('click', function () { add(rem, 'سداد كامل'); });
      });
  }

  /* ---------------- loans: sheets ---------------- */

  function sheetLoanPerson(name) {
    var g = loanGroups().filter(function (x) { return x.name === name; })[0];
    if (!g) return;
    var cards = g.loans.slice().sort(function (a, b) {
      return a.date === b.date ? (b.createdAt || 0) - (a.createdAt || 0) : (a.date < b.date ? 1 : -1);
    }).map(function (l) {
      var rem = loanRemaining(l), got = loanReceived(l);
      var recs = (l.receipts || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).map(function (p) {
        return '<div class="pay-row"><span>' + escapeHtml(dateLabel(p.date)) + (p.note ? ' · ' + escapeHtml(p.note) : '') + '</span>' +
          '<span class="amt">' + num(fmtMoney(p.amount)) + '</span></div>';
      }).join('');
      return '<div class="debt-card">' +
        '<div class="debt-card-head"><div><div class="debt-card-amt">' + num(fmtMoney(l.amount)) + ' ج.م</div>' +
        '<div class="debt-card-meta">' + escapeHtml(dateLabel(l.date)) + (l.note ? ' · ' + escapeHtml(l.note) : '') + '</div></div>' +
        '<div class="debt-remaining"><span class="k">متبقي</span><b>' + num(fmtMoney(rem)) + '</b></div></div>' +
        (got > 0 ? '<div class="hint">استلمت ' + num(fmtMoney(got)) + ' ج.م</div>' : '') +
        (recs ? '<div class="pay-list">' + recs + '</div>' : '') +
        '<div class="debt-actions">' +
          (rem > 0.004
            ? '<button type="button" class="btn btn-ghost btn-sm" data-act="loan-receipt" data-id="' + l.id + '">سجّل تحصيل</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-act="loan-settle" data-id="' + l.id + '">اقفله</button>'
            : '<span class="settled-tag">اتحصّل</span>') +
          '<button type="button" class="icon-btn" data-act="del-loan" data-id="' + l.id + '" aria-label="حذف">' + ICONS.trash + '</button>' +
        '</div></div>';
    }).join('');

    openSheet(name,
      '<div class="card tight" style="display:flex;justify-content:space-between;align-items:center">' +
        '<span class="eyebrow">المتبقي ليك عند ' + escapeHtml(name) + '</span>' +
        '<span class="num" style="font-size:18px;font-weight:700">' + num(fmtMoney(Math.max(0, g.remaining))) + ' ج.م</span></div>' +
      cards +
      '<button type="button" class="btn btn-primary btn-block" data-act="add-loan" data-person="' + escapeHtml(name) + '">+ فلوس ليا</button>');
  }

  function sheetAddLoan(person) {
    var names = loanGroups().map(function (g) { return g.name; });
    openSheet('فلوس ليا',
      '<div class="field"><label class="label" for="lPerson">اسم الشخص</label>' +
        '<input class="input" id="lPerson" type="text" list="peopleList" autocomplete="off" placeholder="اكتب الاسم" value="' + escapeHtml(person || '') + '">' +
        '<datalist id="peopleList">' + names.map(function (n) { return '<option value="' + escapeHtml(n) + '"></option>'; }).join('') + '</datalist></div>' +
      '<div class="field"><label class="label" for="lAmount">المبلغ</label>' +
        '<input class="input" id="lAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label class="label" for="lDate">التاريخ</label>' +
        '<input class="input" id="lDate" type="date" value="' + todayISO() + '"></div>' +
      '<div class="field"><label class="label" for="lNote">ملاحظة</label>' +
        '<input class="input" id="lNote" type="text" placeholder="اختياري"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="lSave">سجّل</button>',
      function () {
        $('lPerson').focus();
        $('lSave').addEventListener('click', function () {
          var person = $('lPerson').value.trim().replace(/\s+/g, ' ');
          var amount = parseAmount($('lAmount').value);
          var date = $('lDate').value;
          if (!person) { toast('اكتب اسم الشخص', null, true); return; }
          if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', null, true); return; }
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', null, true); return; }
          state.loans.push({
            id: uid(), person: person, amount: Math.round(amount * 100) / 100,
            date: date, note: $('lNote').value.trim(), createdAt: Date.now(), receipts: []
          });
          if (!saveState()) return;
          closeSheet();
          toast('اتسجل: ' + fmtMoney(amount) + ' ج.م عند ' + person);
          render();
          sheetLoanPerson(person);
        });
      });
  }

  function sheetLoanReceipt(loanId) {
    var l = (state.loans || []).filter(function (x) { return x.id === loanId; })[0];
    if (!l) return;
    var rem = loanRemaining(l);
    function add(amount, note) {
      if (!(amount > 0)) { toast('اكتب مبلغ أكبر من صفر', null, true); return; }
      var date = $('rDate').value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('التاريخ مش مظبوط', null, true); return; }
      // تحصيل مش مصروف: بيتسجل في الفلوس اللي ليا بس، ومش بيلمس state.expenses
      l.receipts.push({ id: uid(), amount: Math.round(amount * 100) / 100, date: date, note: note || '', createdAt: Date.now() });
      if (!saveState()) return;
      closeSheet();
      var left = loanRemaining(l);
      toast(left > 0.004 ? 'اتسجل · باقي ' + fmtMoney(left) + ' ج.م' : 'الفلوس رجعت كلها');
      render();
      sheetLoanPerson(l.person);
    }
    openSheet('تحصيل من ' + l.person,
      '<p class="hint">المتبقي ' + num(fmtMoney(rem)) + ' ج.م من أصل ' + num(fmtMoney(l.amount)) + ' ج.م</p>' +
      '<p class="hint">ده مش مصروف، فمش هيزوّد مصاريف الشهر.</p>' +
      '<div class="field"><label class="label" for="rAmount">المبلغ</label>' +
        '<input class="input" id="rAmount" type="text" inputmode="decimal" placeholder="0"></div>' +
      '<div class="field"><label class="label" for="rDate">التاريخ</label>' +
        '<input class="input" id="rDate" type="date" value="' + todayISO() + '"></div>' +
      '<div class="field"><label class="label" for="rNote">ملاحظة</label>' +
        '<input class="input" id="rNote" type="text" placeholder="اختياري"></div>' +
      '<button type="button" class="btn btn-primary btn-block" id="rSave">سجّل التحصيل</button>' +
      '<button type="button" class="btn btn-ghost btn-block" id="rAll">استلمت المتبقي كله · ' + money0(rem) + '</button>',
      function () {
        $('rAmount').focus();
        $('rSave').addEventListener('click', function () { add(parseAmount($('rAmount').value), $('rNote').value.trim()); });
        $('rAll').addEventListener('click', function () { add(rem, 'تحصيل كامل'); });
      });
  }

  /* ============================================================
     csv · backup
     ============================================================ */

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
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

  function exportExpenses() {
    if (!state.expenses.length) { toast('مفيش بيانات تتصدّر', null, true); return; }
    var rows = [['التاريخ', 'المبلغ', 'الفئة', 'ملاحظة']];
    state.expenses.slice().sort(function (a, b) {
      return a.date === b.date ? (a.createdAt || 0) - (b.createdAt || 0) : (a.date < b.date ? -1 : 1);
    }).forEach(function (e) { rows.push([e.date, String(e.amount), e.category, e.note || '']); });
    downloadCSV(rows, 'masareefy-' + todayISO() + '.csv');
  }

  function exportDebts() {
    if (!state.debts.length) { toast('مفيش ديون تتصدّر', null, true); return; }
    var rows = [['الشخص', 'النوع', 'المبلغ', 'التاريخ', 'ملاحظة']];
    state.debts.forEach(function (d) {
      rows.push([d.person, 'دين', String(d.amount), d.date, d.note || '']);
      (d.payments || []).forEach(function (p) { rows.push([d.person, 'دفعة', String(p.amount), p.date, p.note || '']); });
    });
    downloadCSV(rows, 'masareefy-debts-' + todayISO() + '.csv');
  }

  function exportLoans() {
    if (!state.loans || !state.loans.length) { toast('مفيش فلوس ليا تتصدّر', null, true); return; }
    var rows = [['الشخص', 'النوع', 'المبلغ', 'التاريخ', 'ملاحظة']];
    state.loans.forEach(function (l) {
      rows.push([l.person, 'فلوس ليا', String(l.amount), l.date, l.note || '']);
      (l.receipts || []).forEach(function (p) { rows.push([l.person, 'تحصيل', String(p.amount), p.date, p.note || '']); });
    });
    downloadCSV(rows, 'masareefy-loans-' + todayISO() + '.csv');
  }

  function parseCSV(text) {
    text = text.replace(/^\ufeff/, '');
    var rows = [], row = [], field = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
        else field += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { row.push(field); field = ''; }
      else if (ch === '\n' || ch === '\r') {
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
      if (mo > 12 && d <= 12) { var t = d; d = mo; mo = t; }
      if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
      return y + '-' + pad(mo) + '-' + pad(d);
    }
    return null;
  }

  function handleImport(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var rows = parseCSV(String(reader.result || ''));
      if (!rows.length) { toast('الملف فاضي', null, true); return; }
      var head = rows[0].map(function (c) { return c.trim().toLowerCase(); });
      var hasHeader = head.some(function (c) { return c === 'التاريخ' || c === 'date' || c === 'المبلغ' || c === 'amount'; });
      var body = hasHeader ? rows.slice(1) : rows;
      var parsed = [], bad = 0;
      body.forEach(function (r) {
        var date = normDate(r[0]);
        var amount = parseAmount(r[1]);
        if (!date || !(amount > 0)) { bad++; return; }
        parsed.push({
          id: uid(), amount: Math.round(amount * 100) / 100,
          category: (r[2] || '').trim() || 'تانية', date: date, note: (r[3] || '').trim(), createdAt: Date.now()
        });
      });
      if (!parsed.length) { toast('مفيش صفوف صالحة', null, true); return; }
      openSheet('استيراد ' + parsed.length + ' مصروف',
        '<p class="hint">' + (bad ? 'و' + bad + ' صف مش مفهوم هيتخطى. ' : '') + 'تحب تضيفهم على الموجود ولا تستبدل؟</p>' +
        '<button type="button" class="btn btn-primary btn-block" id="impMerge">ضيف على الموجود</button>' +
        '<button type="button" class="btn btn-ghost btn-block" id="impReplace">استبدل كل البيانات</button>',
        function () {
          function adopt(list) {
            parsed.forEach(function (e) {
              if (!state.categories.some(function (c) { return c.name === e.category; })) {
                state.categories.push({ name: e.category, icon: 'tag', custom: true });
              }
            });
            state.expenses = list;
            saveState();
            closeSheet();
            toast('اتستورد ' + parsed.length + ' مصروف');
            render();
          }
          $('impMerge').addEventListener('click', function () { adopt(state.expenses.concat(parsed)); });
          $('impReplace').addEventListener('click', function () { adopt(parsed); });
        });
    };
    reader.readAsText(file, 'utf-8');
  }

  function snapshot() {
    try {
      localStorage.setItem('masareefy.backup', JSON.stringify({ date: new Date().toISOString(), data: state }));
    } catch (e) { /* quota: keep going */ }
  }

  function restoreBackup() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem('masareefy.backup') || 'null'); } catch (e) { raw = null; }
    if (!raw || !raw.data) { toast('مفيش نسخة احتياطية', null, true); return; }
    openSheet('استرجاع نسخة؟',
      '<p class="hint">هترجع بيانات ' + escapeHtml(dateLabel(String(raw.date || '').slice(0, 10))) +
      ' (' + (raw.data.expenses || []).length + ' مصروف). اللي اتسجل بعد كده هيتشال.</p>' +
      '<button type="button" class="btn btn-primary btn-block" id="restoreOk">استرجع</button>' +
      '<button type="button" class="btn btn-ghost btn-block" data-act="close-sheet">إلغاء</button>',
      function () {
        $('restoreOk').addEventListener('click', function () {
          try {
            localStorage.setItem(STORE_KEY, JSON.stringify(raw.data));
            state = loadState();
            closeSheet();
            toast('اترجع النسخة');
            render();
          } catch (e) { toast('مش قادر أسترجع', null, true); }
        });
      });
  }

  /* ============================================================
     actions
     ============================================================ */

  function addExpense() {
    var amount = parseAmount(ui.addAmount);
    if (!(amount > 0)) { toast('اكتب المبلغ', null, true); return; }
    var cat = ui.addCat || (state.categories[0] && state.categories[0].name);
    if (!cat) { toast('اختار فئة', null, true); return; }
    var e = {
      id: uid(), amount: Math.round(amount * 100) / 100, category: cat,
      date: ui.addDate, note: ui.addNote.trim(), createdAt: Date.now()
    };
    state.expenses.push(e);
    if (!saveState()) return;
    ui.addAmount = '';
    ui.addNote = '';
    ui.addDate = todayISO();
    toast('اتسجل ' + fmtMoney(e.amount) + ' ج.م · ' + cat, 'تراجع', false, function () {
      state.expenses = state.expenses.filter(function (x) { return x.id !== e.id; });
      saveState();
      render();
      toast('اتشال');
    });
    navigate('home');
  }

  function deleteExpense(id) {
    var e = state.expenses.filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    var linked = e.payId ? findPayment(e.payId) : null;
    state.expenses = state.expenses.filter(function (x) { return x.id !== id; });
    if (linked) {
      linked.debt.payments = linked.debt.payments.filter(function (p) { return p.id !== linked.pay.id; });
    }
    saveState();
    closeSheet();
    render();
    toast('اتحذف ' + fmtMoney(e.amount) + ' ج.م' + (linked ? ' · ورجع في الدين' : ''), 'تراجع', false, function () {
      state.expenses.push(e);
      if (linked) {
        if (!Array.isArray(linked.debt.payments)) linked.debt.payments = [];
        linked.debt.payments.push(linked.pay);
      }
      saveState();
      render();
      toast('رجع تاني');
    });
  }

  function keypad(key) {
    var v = ui.addAmount;
    if (key === 'del') { ui.addAmount = v.slice(0, -1); }
    else if (key === '.') { if (v.indexOf('.') < 0) ui.addAmount = (v || '0') + '.'; }
    else {
      if (v === '0') v = '';
      var next = v + key;
      var parts = next.split('.');
      if (parts[1] && parts[1].length > 2) return;
      if (parts[0].replace(/^0(?=\d)/, '').length > 9) return;
      ui.addAmount = next.replace(/^0(?=\d)/, '');
    }
    render();
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'tab') { navigate(el.getAttribute('data-tab')); return; }
    if (act === 'open-add') { ui.addAmount = ''; ui.addNote = ''; ui.addDate = todayISO(); navigate('add'); return; }
    if (act === 'close-add' || act === 'home') { navigate('home'); return; }
    if (act === 'log') { ui.logMonth = monthKey(todayISO()); navigate('log'); return; }
    if (act === 'settings') { navigate('settings'); return; }
    if (act === 'close-sheet') { closeSheet(); return; }
    if (act === 'pick-cat') { ui.addCat = el.getAttribute('data-cat'); render(); return; }
    if (act === 'key') { keypad(el.getAttribute('data-key')); return; }
    if (act === 'save-expense') { addExpense(); return; }
    if (act === 'new-cat') { sheetManageCats(); return; }
    if (act === 'pick-date') {
      sheetDate(ui.addDate, function (d) { ui.addDate = d; render(); });
      return;
    }
    if (act === 'edit-note') {
      openSheet('ملاحظة',
        '<div class="field"><input class="input" id="noteInput" type="text" value="' + escapeHtml(ui.addNote) +
        '" placeholder="مثال: غدا مع الشباب" maxlength="60"></div>' +
        '<button type="button" class="btn btn-primary btn-block" id="noteSave">حفظ</button>',
        function () {
          $('noteInput').focus();
          $('noteSave').addEventListener('click', function () {
            ui.addNote = $('noteInput').value.trim();
            closeSheet();
            render();
          });
          $('noteInput').addEventListener('keydown', function (ev2) {
            if (ev2.key === 'Enter') $('noteSave').click();
          });
        });
      return;
    }
    if (act === 'edit-expense') { sheetEditExpense(el.getAttribute('data-id')); return; }
    if (act === 'save-edit') {
      var id = el.getAttribute('data-id');
      var e = state.expenses.filter(function (x) { return x.id === id; })[0];
      if (!e) return;
      var amount = parseAmount($('eAmount').value);
      if (!(amount > 0)) { toast('المبلغ مش مظبوط', null, true); return; }
      e.amount = Math.round(amount * 100) / 100;
      e.category = $('sheet').dataset.cat || e.category;
      e.date = $('eDate').value || e.date;
      e.note = $('eNote').value.trim();
      if (e.payId) {
        var lp = findPayment(e.payId);
        if (lp) { lp.pay.amount = e.amount; lp.pay.date = e.date; }
      }
      saveState();
      var keepY = window.scrollY;
      closeSheet();
      toast('اتحفظ التعديل');
      render();
      window.scrollTo(0, keepY);
      return;
    }
    if (act === 'delete-expense') { deleteExpense(el.getAttribute('data-id')); return; }
    if (act === 'month') {
      var delta = Number(el.getAttribute('data-delta'));
      if (el.getAttribute('data-scope') === 'ins') ui.insMonth = shiftMonth(ui.insMonth, delta);
      else ui.logMonth = shiftMonth(ui.logMonth, delta);
      render();
      return;
    }
    if (act === 'month-today') {
      if (el.getAttribute('data-scope') === 'ins') ui.insMonth = monthKey(todayISO());
      else ui.logMonth = monthKey(todayISO());
      render();
      return;
    }
    if (act === 'person') { ui.person = el.getAttribute('data-person'); sheetPerson(ui.person); return; }
    if (act === 'add-debt') { sheetAddDebt(el.getAttribute('data-person') || ''); return; }
    if (act === 'loan-person') { ui.loanPerson = el.getAttribute('data-person'); sheetLoanPerson(ui.loanPerson); return; }
    if (act === 'add-loan') { sheetAddLoan(el.getAttribute('data-person') || ''); return; }
    if (act === 'loan-receipt') { sheetLoanReceipt(el.getAttribute('data-id')); return; }
    if (act === 'loan-settle') {
      var lo = (state.loans || []).filter(function (x) { return x.id === el.getAttribute('data-id'); })[0];
      if (!lo) return;
      var lrem = loanRemaining(lo);
      lo.receipts.push({ id: uid(), amount: lrem, date: todayISO(), note: 'تحصيل كامل', createdAt: Date.now() });
      saveState();
      closeSheet();
      toast('اتحصّل · ' + fmtMoney(lrem) + ' ج.م');
      render();
      sheetLoanPerson(lo.person);
      return;
    }
    if (act === 'del-loan') {
      var lid = el.getAttribute('data-id');
      var goneLoan = (state.loans || []).filter(function (x) { return x.id === lid; })[0];
      if (!goneLoan) return;
      state.loans = state.loans.filter(function (x) { return x.id !== lid; });
      saveState();
      closeSheet();
      render();
      toast('اتحذف', 'تراجع', false, function () {
        state.loans.push(goneLoan);
        saveState();
        render();
        toast('رجع تاني');
      });
      return;
    }
    if (act === 'edit-collect') {
      sheetNumber('التحصيل الشهري', 'المبلغ اللي متوقع تستلمه في الشهر', Number(state.settings.collectMonthly) || 0,
        'بنستخدمه لحساب مدة التحصيل.', function (v) {
          state.settings.collectMonthly = v; saveState(); render();
        });
      return;
    }
    if (act === 'export-loans') { exportLoans(); return; }
    if (act === 'pay') { sheetPayment(el.getAttribute('data-id')); return; }
    if (act === 'settle') {
      var d = state.debts.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0];
      if (!d) return;
      var rem = debtRemaining(d);
      addDebtPayment(d, rem, todayISO(), 'سداد كامل');
      saveState();
      closeSheet();
      toast('اتقفل · ' + fmtMoney(rem) + ' ج.م');
      render();
      sheetPerson(d.person);
      return;
    }
    if (act === 'del-debt') {
      var did = el.getAttribute('data-id');
      var dd = state.debts.filter(function (x) { return x.id === did; })[0];
      if (!dd) return;
      var ddExp = state.expenses.filter(function (e) { return e.debtId === did; });
      state.debts = state.debts.filter(function (x) { return x.id !== did; });
      state.expenses = state.expenses.filter(function (e) { return e.debtId !== did; });
      saveState();
      closeSheet();
      render();
      toast('اتحذف الدين' + (ddExp.length ? ' و' + ddExp.length + ' دفعة من المصاريف' : ''), 'تراجع', false, function () {
        state.debts.push(dd);
        state.expenses = state.expenses.concat(ddExp);
        saveState();
        render();
        toast('رجع تاني');
      });
      return;
    }
    if (act === 'edit-budget') {
      sheetNumber('ميزانية الشهر', 'المبلغ اللي تحب تصرفه في الشهر', monthBudget(),
        'هنقسمه على الأيام ونقولك تقدر تصرف كام في اليوم.', function (v) {
          state.settings.budget = v; saveState(); render(); toast(v ? 'اتحددت الميزانية' : 'اتشالت الميزانية');
        });
      return;
    }
    if (act === 'edit-repay') {
      sheetNumber('السداد الشهري', 'المبلغ اللي تقدر تسدده في الشهر', Number(state.settings.repayMonthly) || 0,
        'بنستخدمه لحساب مدة السداد.', function (v) {
          state.settings.repayMonthly = v; saveState(); render();
        });
      return;
    }
    if (act === 'manage-recurring') { sheetRecurring(); return; }
    if (act === 'add-rec') { ui.recName = ''; ui.recAmount = ''; ui.recDay = 1; ui.recCat = null; sheetAddRec(); return; }
    if (act === 'rec-cat') { ui.recCat = el.getAttribute('data-cat'); sheetAddRec(); return; }
    if (act === 'rec-toggle') {
      var rr = state.recurring.filter(function (x) { return x.id === el.getAttribute('data-id'); })[0];
      if (!rr) return;
      rr.active = !rr.active;
      saveState();
      sheetRecurring();
      toast(rr.active ? 'شغّال تاني' : 'موقوف مؤقتًا');
      return;
    }
    if (act === 'rec-del') {
      var rid = el.getAttribute('data-id');
      var gone = state.recurring.filter(function (x) { return x.id === rid; })[0];
      if (!gone) return;
      state.recurring = state.recurring.filter(function (x) { return x.id !== rid; });
      saveState();
      sheetRecurring();
      toast('اتشال المتكرر', 'تراجع', false, function () {
        state.recurring.push(gone);
        saveState();
        render();
        toast('رجع تاني');
      });
      return;
    }
    if (act === 'save-rec') {
      var rname = ($('rName').value || '').trim();
      var ramount = parseAmount($('rAmount').value);
      var rday = Math.min(31, Math.max(1, parseInt($('rDay').value, 10) || 1));
      ui.recName = rname; ui.recAmount = $('rAmount').value; ui.recDay = rday;
      if (!rname) { toast('اكتب اسم المصروف', null, true); return; }
      if (!(ramount > 0)) { toast('المبلغ مش مظبوط', null, true); return; }
      state.recurring.push({
        id: uid(), name: rname, amount: Math.round(ramount * 100) / 100,
        category: ui.recCat || (state.categories[0] && state.categories[0].name) || 'تانية',
        day: rday, start: monthKey(todayISO()), lastPosted: monthKey(todayISO()),
        active: true, createdAt: Date.now()
      });
      saveState();
      ui.recName = ''; ui.recAmount = ''; ui.recDay = 1;
      closeSheet();
      render();
      toast('اتضاف · أول تسجيل ' + monthLabel(shiftMonth(monthKey(todayISO()), 1)));
      return;
    }
    if (act === 'edit-goal') { sheetGoal(); return; }
    if (act === 'save-goal') {
      var gname = ($('gName').value || '').trim();
      var gtarget = parseAmount($('gTarget').value);
      var gdue = $('gDue').value || '';
      if (!(gtarget > 0)) { toast('اكتب مبلغ الهدف', null, true); return; }
      if (!state.goal) state.goal = { name: '', target: 0, due: '', deposits: [] };
      state.goal.name = gname || 'هدفي';
      state.goal.target = Math.round(gtarget * 100) / 100;
      state.goal.due = gdue;
      saveState();
      closeSheet();
      render();
      toast('اتحفظ الهدف');
      return;
    }
    if (act === 'del-goal') {
      var oldGoal = state.goal;
      state.goal = { name: '', target: 0, due: '', deposits: [] };
      saveState();
      closeSheet();
      render();
      toast('اتشال الهدف', 'تراجع', false, function () {
        state.goal = oldGoal; saveState(); render(); toast('رجع تاني');
      });
      return;
    }
    if (act === 'goal-add') { sheetGoalAdd(); return; }
    if (act === 'save-goal-add') {
      var ga = parseAmount($('gaAmount').value);
      if (!(ga > 0)) { toast('المبلغ مش مظبوط', null, true); return; }
      if (!state.goal) state.goal = { name: '', target: 0, due: '', deposits: [] };
      state.goal.deposits.push({ id: uid(), amount: Math.round(ga * 100) / 100, date: $('gaDate').value || todayISO(), createdAt: Date.now() });
      saveState();
      closeSheet();
      render();
      toast('اتسجل التحويش ' + fmtMoney(ga) + ' ج.م', 'تراجع', false, function () {
        state.goal.deposits.pop(); saveState(); render(); toast('اتشال');
      });
      return;
    }
    if (act === 'edit-cat-budgets') { sheetCatBudgets(); return; }
    if (act === 'manage-cats') { sheetManageCats(); return; }
    if (act === 'export-expenses') { exportExpenses(); return; }
    if (act === 'export-debts') { exportDebts(); return; }
    if (act === 'import-csv') { $('importFile').click(); return; }
    if (act === 'restore-backup') { restoreBackup(); return; }
    if (act === 'wipe') {
      openSheet('مسح كل البيانات؟',
        '<p class="hint">كل المصاريف والديون والفئات هتتمسح من الجهاز. الخطوة دي مش بترجع.</p>' +
        '<button type="button" class="btn btn-danger btn-block" id="wipeOk">امسح كل حاجة</button>' +
        '<button type="button" class="btn btn-ghost btn-block" data-act="close-sheet">إلغاء</button>',
        function () {
          $('wipeOk').addEventListener('click', function () {
            state.expenses = [];
            state.debts = [];
            state.loans = [];
            state.settings = { budget: 0, catBudgets: {}, fixed: [], wants: [], repayMonthly: 0, collectMonthly: 0 };
            state.categories = DEFAULT_CATEGORIES.map(function (c) { return { name: c.name, icon: c.icon, custom: false }; });
            saveState();
            closeSheet();
            toast('اتمسح كله');
            render();
          });
        });
      return;
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.getAttribute('data-role') === 'search') {
      ui.search = ev.target.value;
      // re-render, keeping focus and caret in the search box
      var scrollTop = window.scrollY;
      var focused = document.activeElement === ev.target;
      render();
      if (focused) {
        var inp = document.querySelector('[data-role="search"]');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }
      window.scrollTo(0, scrollTop);
    }
  });

  $('toastAction').addEventListener('click', function () {
    if (undoFn) { var fn = undoFn; undoFn = null; fn(); }
  });

  $('scrim').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !$('sheet').hidden) closeSheet();
  });

  $('importFile').addEventListener('change', function () {
    var f = $('importFile').files && $('importFile').files[0];
    if (f) handleImport(f);
    $('importFile').value = '';
  });

  window.addEventListener('scroll', function () {
    var bar = document.querySelector('.appbar');
    if (bar) bar.classList.toggle('scrolled', window.scrollY > 4);
  }, { passive: true });

  /* ============================================================
     boot
     ============================================================ */

  function init() {
    var hash = (location.hash || '').replace('#/', '');
    if (['home', 'insights', 'debts', 'loans'].indexOf(hash) >= 0) ui.screen = hash;
    snapshot();
    var posted = runRecurring();
    render();
    if (posted.length) {
      var total = posted.reduce(function (a, x) { return a + x.amount; }, 0);
      toast('اتسجلت ' + num(posted.length) + ' مصاريف متكررة · ' + money0(total), 'شوف', false, function () {
        ui.logMonth = monthKey(todayISO());
        navigate('log');
      });
    }
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(function (reg) {
          if (reg && reg.update) reg.update();
        }).catch(function () { /* offline only */ });
      });
    }
  }

  // keep an automatic local backup on every change
  var _save = saveState;
  saveState = function () {
    var ok = _save();
    if (ok) snapshot();
    return ok;
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
