/* Toot / توت — theme, size finder, order message, scroll reveal.
   Classic script, no modules, no dependencies. Works from file://. */

(function () {
  'use strict';

  var root = document.documentElement;
  var LANG = root.getAttribute('lang') === 'en' ? 'en' : 'ar';
  var IG = 'https://instagram.com/reda_mhmd.co';

  var T = {
    en: {
      themeToDark: 'Switch to dark theme',
      themeToLight: 'Switch to light theme',
      hint: 'Type a height, or pick an age.',
      sizeWord: 'Size',
      fits: 'Fits {lo}–{hi} cm · about {age}',
      tooTall: 'That is above our largest size, 152. Message us and we order it from the same makers, about two weeks.',
      tooSmall: 'That is below our smallest size, 50, which is the newborn size.',
      useThis: 'Use this size in the order',
      ageNone: 'Not sure',
      ages: [['62', '0–3 months'], ['68', '3–6 months'], ['74', '6–9 months'], ['80', '9–12 months'],
             ['92', '1–2 years'], ['98', '2–3 years'], ['104', '3–4 years'], ['110', '4–5 years'],
             ['116', '5–6 years'], ['122', '6–7 years'], ['128', '7–8 years'], ['134', '8–9 years'],
             ['140', '9–10 years'], ['146', '10–12 years']],
      hello: 'Hello Toot! I would like to order:',
      generic: 'Hello Toot! I have a question about an order.',
      itemNone: 'Not sure yet',
      items: [['clothes', 'Clothing'], ['toys', 'Toys'], ['gift', 'Gift set'], ['other', 'Something else']],
      bItem: 'Item', bAge: 'Child age', bSize: 'Size', bName: 'Name', bNote: 'Note',
      copied: 'Copied.',
      copyFail: 'Copy did not work. Select the text and copy it.'
    },
    ar: {
      themeToDark: 'التحويل للوضع الغامق',
      themeToLight: 'التحويل للوضع الفاتح',
      hint: 'اكتب الطول أو اختار السن.',
      sizeWord: 'مقاس',
      fits: 'بيظبط من {lo} لـ {hi} سم · حوالي {age}',
      tooTall: 'ده أطول من أكبر مقاس عندنا، 152. كلّمنا وإحنا نطلبه من نفس الورش، حوالي أسبوعين.',
      tooSmall: 'ده أصغر من أصغر مقاس، 50، وهو مقاس حديث الولادة.',
      useThis: 'استخدم المقاس ده في الطلب',
      ageNone: 'مش متأكد',
      ages: [['62', '0–3 شهور'], ['68', '3–6 شهور'], ['74', '6–9 شهور'], ['80', '9–12 شهر'],
             ['92', 'سنة لسنتين'], ['98', '2–3 سنين'], ['104', '3–4 سنين'], ['110', '4–5 سنين'],
             ['116', '5–6 سنين'], ['122', '6–7 سنين'], ['128', '7–8 سنين'], ['134', '8–9 سنين'],
             ['140', '9–10 سنين'], ['146', '10–12 سنة']],
      hello: 'أهلاً توت! عايز أطلب:',
      generic: 'أهلاً توت! عندي سؤال عن طلب.',
      itemNone: 'لسه مش متأكد',
      items: [['clothes', 'ملابس'], ['toys', 'ألعاب'], ['gift', 'علبة هدايا'], ['other', 'حاجة تانية']],
      bItem: 'الحاجة', bAge: 'سن الطفل', bSize: 'المقاس', bName: 'الاسم', bNote: 'ملاحظات',
      copied: 'تم النسخ.',
      copyFail: 'النسخ مشتغلش. علّم على النص وانسخه.'
    }
  };
  var t = T[LANG];

  var SIZES = [
    { cm: 50, lo: 44, hi: 56, en: 'newborn', ar: 'حديث الولادة' },
    { cm: 56, lo: 56, hi: 62, en: '1–2 months', ar: 'شهر لشهرين' },
    { cm: 62, lo: 62, hi: 68, en: '2–4 months', ar: '2–4 شهور' },
    { cm: 68, lo: 68, hi: 74, en: '4–6 months', ar: '4–6 شهور' },
    { cm: 74, lo: 74, hi: 80, en: '6–9 months', ar: '6–9 شهور' },
    { cm: 80, lo: 80, hi: 86, en: '9–12 months', ar: '9–12 شهر' },
    { cm: 86, lo: 86, hi: 92, en: '12–18 months', ar: 'سنة لسنة ونص' },
    { cm: 92, lo: 92, hi: 98, en: '18–24 months', ar: 'سنة ونص لسنتين' },
    { cm: 98, lo: 98, hi: 104, en: '2–3 years', ar: '2–3 سنين' },
    { cm: 104, lo: 104, hi: 110, en: '3–4 years', ar: '3–4 سنين' },
    { cm: 110, lo: 110, hi: 116, en: '4–5 years', ar: '4–5 سنين' },
    { cm: 116, lo: 116, hi: 122, en: '5–6 years', ar: '5–6 سنين' },
    { cm: 122, lo: 122, hi: 128, en: '6–7 years', ar: '6–7 سنين' },
    { cm: 128, lo: 128, hi: 134, en: '7–8 years', ar: '7–8 سنين' },
    { cm: 134, lo: 134, hi: 140, en: '8–9 years', ar: '8–9 سنين' },
    { cm: 140, lo: 140, hi: 146, en: '9–10 years', ar: '9–10 سنين' },
    { cm: 146, lo: 146, hi: 152, en: '10–11 years', ar: '10–11 سنة' },
    { cm: 152, lo: 152, hi: 158, en: '11–12 years', ar: '11–12 سنة' }
  ];

  /* In RTL, an en dash between two numbers is neutral and splits them into
     separate runs, so "0–3" can read as "3–0". Isolate every range. */
  function isoRanges(s) {
    return String(s).replace(/(\d+)\s*([–-])\s*(\d+)/g, '\u2066$1$2$3\u2069');
  }

  var state = { theme: root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', height: '', age: '' };

  function $(id) { return document.getElementById(id); }

  var el = {
    toggle: $('theme-toggle'),
    height: $('f-height'),
    age: $('f-age'),
    out: $('finder-out'),
    item: $('e-item'),
    eAge: $('e-age'),
    eSize: $('e-size'),
    eName: $('e-name'),
    eNote: $('e-note'),
    preview: $('preview-body'),
    igLink: $('ig-link'),
    copyBtn: $('copy-btn'),
    copyStatus: $('copy-status')
  };

  /* ---------- theme ---------- */

  function setTheme(theme, remember) {
    state.theme = theme;
    root.setAttribute('data-theme', theme);
    if (el.toggle) {
      el.toggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      el.toggle.setAttribute('aria-label', theme === 'dark' ? t.themeToLight : t.themeToDark);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0F1A1E' : '#FFF8F0');
    if (remember) { try { localStorage.setItem('toot.theme', theme); } catch (e) {} }
  }

  if (el.toggle) {
    el.toggle.addEventListener('click', function () {
      setTheme(state.theme === 'dark' ? 'light' : 'dark', true);
    });
  }
  setTheme(state.theme, false);

  /* ---------- selects ---------- */

  function fillSelect(sel, pairs, noneLabel) {
    if (!sel) return;
    var prev = sel.value;
    sel.innerHTML = '';
    sel.appendChild(new Option(noneLabel, ''));
    pairs.forEach(function (p) { sel.appendChild(new Option(isoRanges(p[1]), p[0])); });
    sel.value = prev || '';
  }

  fillSelect(el.age, t.ages, t.ageNone);
  fillSelect(el.item, t.items, t.itemNone);

  /* ---------- size finder ---------- */

  function sizeForHeight(h) {
    if (h < SIZES[0].lo) return { tooSmall: true };
    for (var i = 0; i < SIZES.length; i++) {
      if (h < SIZES[i].hi) return SIZES[i];
    }
    return { tooTall: true };
  }

  function renderFinder() {
    if (!el.out) return;
    var height = parseFloat(state.height);
    var row = null, msg = '';

    if (!isNaN(height) && height > 0) {
      var res = sizeForHeight(height);
      if (res.tooSmall) msg = t.tooSmall;
      else if (res.tooTall) msg = t.tooTall;
      else row = res;
    } else if (state.age) {
      var byAge = sizeForHeight(parseInt(state.age, 10));
      if (!byAge.tooSmall && !byAge.tooTall) row = byAge;
    }

    if (!row && !msg) {
      el.out.className = 'finder-out';
      el.out.textContent = t.hint;
      return;
    }

    el.out.className = 'finder-out is-set';
    el.out.innerHTML = '';

    if (row) {
      var p1 = document.createElement('p');
      p1.className = 'finder-size';
      p1.appendChild(document.createTextNode(t.sizeWord + ' '));
      var strong = document.createElement('strong');
      strong.textContent = String(row.cm);
      p1.appendChild(strong);
      el.out.appendChild(p1);

      var p2 = document.createElement('p');
      p2.textContent = t.fits.replace('{lo}', String(row.lo)).replace('{hi}', String(row.hi))
        .replace('{age}', isoRanges(LANG === 'ar' ? row.ar : row.en));
      el.out.appendChild(p2);

      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'enq';
      b.setAttribute('data-use-size', String(row.cm));
      b.textContent = t.useThis;
      el.out.appendChild(b);
    } else {
      var p3 = document.createElement('p');
      p3.textContent = msg;
      el.out.appendChild(p3);
    }
  }

  if (el.height) {
    el.height.addEventListener('input', function () {
      state.height = el.height.value;
      state.age = '';
      if (el.age) el.age.value = '';
      renderFinder();
    });
  }
  if (el.age) {
    el.age.addEventListener('change', function () {
      state.age = el.age.value;
      if (state.age) { state.height = ''; if (el.height) el.height.value = ''; }
      renderFinder();
    });
  }
  if (el.out) {
    el.out.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-use-size]') : null;
      if (!btn) return;
      if (el.eSize) el.eSize.value = btn.getAttribute('data-use-size');
      renderMessage();
      jumpToOrder(el.eSize);
    });
  }
  renderFinder();

  /* ---------- order message ---------- */

  function labelFor(pairs, value) {
    for (var i = 0; i < pairs.length; i++) if (pairs[i][0] === value) return pairs[i][1];
    return '';
  }

  function buildMessage() {
    var lines = [t.hello];
    var item = el.item ? labelFor(t.items, el.item.value) : '';
    var age = el.eAge ? isoRanges(labelFor(t.ages, el.eAge.value)) : '';
    var size = el.eSize ? el.eSize.value.trim() : '';
    var name = el.eName ? el.eName.value.trim() : '';
    var note = el.eNote ? el.eNote.value.trim() : '';
    if (item) lines.push('• ' + t.bItem + ': ' + item);
    if (age) lines.push('• ' + t.bAge + ': ' + age);
    if (size) lines.push('• ' + t.bSize + ': ' + size);
    if (name) lines.push('• ' + t.bName + ': ' + name);
    if (note) lines.push('• ' + t.bNote + ': ' + note);
    if (lines.length === 1) return t.generic;
    return lines.join('\n');
  }

  function renderMessage() {
    if (el.preview) el.preview.textContent = buildMessage();
    /* Instagram has no pre-filled DM link, so the CTA opens the profile. */
    if (el.igLink) el.igLink.href = IG;
  }

  ['e-item', 'e-age'].forEach(function (id) {
    var node = $(id);
    if (node) node.addEventListener('change', renderMessage);
  });
  ['e-size', 'e-name', 'e-note'].forEach(function (id) {
    var node = $(id);
    if (node) node.addEventListener('input', renderMessage);
  });
  renderMessage();

  function jumpToOrder(focusEl) {
    var target = document.getElementById('order');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (focusEl && focusEl.focus) focusEl.focus({ preventScroll: true });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-item]'), function (btn) {
    btn.addEventListener('click', function () {
      if (el.item) el.item.value = btn.getAttribute('data-item');
      if (el.eNote) el.eNote.value = btn.getAttribute('data-name') || '';
      renderMessage();
      jumpToOrder(el.eSize);
    });
  });

  /* ---------- copy ---------- */

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  if (el.copyBtn) {
    el.copyBtn.addEventListener('click', function () {
      var msg = buildMessage();
      var done = function () {
        if (!el.copyStatus) return;
        el.copyStatus.textContent = t.copied;
        setTimeout(function () { if (el.copyStatus) el.copyStatus.textContent = ''; }, 2600);
      };
      var fail = function () { if (el.copyStatus) el.copyStatus.textContent = t.copyFail; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).then(done, function () { legacyCopy(msg) ? done() : fail(); });
      } else {
        legacyCopy(msg) ? done() : fail();
      }
    });
  }

  /* ---------- reveal, once ---------- */

  var groups = [
    ['.sec-head', 0, 0],
    ['.bands > .band', 55, 0],
    ['.pgrid > .pcard', 28, 5],
    ['.ggrid > .gset', 55, 3],
    ['.steps > .step', 55, 3],
    ['.finder', 0, 0],
    ['.notes > .note', 60, 1],
    ['.visit-photo', 0, 0]
  ];

  var items = [];
  groups.forEach(function (g) {
    Array.prototype.forEach.call(document.querySelectorAll(g[0]), function (node, i) {
      node.setAttribute('data-reveal', '');
      if (g[1]) node.style.transitionDelay = (Math.min(i, g[2] || i) * g[1]) + 'ms';
      items.push(node);
    });
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    items.forEach(function (node) { io.observe(node); });
  } else {
    items.forEach(function (node) { node.classList.add('is-in'); });
  }
})();
