/* Dar Layali - classic script, no modules (works from file://). */
(function () {
  'use strict';

  var root = document.documentElement;
  var lang = root.lang === 'en' ? 'en' : 'ar';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var T = {
    ar: {
      toLight: 'الوضع الفاتح',
      toDark: 'الوضع الداكن',
      menu: 'القائمة',
      openNow: 'مفتوح الآن، حتى ',
      closedNow: 'مغلق الآن، نفتح ',
      today: 'اليوم ',
      tomorrow: 'غدًا ',
      at: '',
      copy: 'انسخ الرسالة',
      copied: 'تم النسخ'
    },
    en: {
      toLight: 'Light theme',
      toDark: 'Dark theme',
      menu: 'Menu',
      openNow: 'Open now, until ',
      closedNow: 'Closed now, opens ',
      today: 'today at ',
      tomorrow: 'tomorrow at ',
      at: '',
      copy: 'Copy message',
      copied: 'Copied'
    }
  }[lang];

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- theme ---------- */
  var themeBtn = $('#themeBtn');
  var metaTheme = $('meta[name="theme-color"]');
  function paintTheme() {
    var dark = root.getAttribute('data-theme') !== 'light';
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0b0a09' : '#f4eee5');
    if (!themeBtn) return;
    themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', dark ? T.toLight : T.toDark);
    themeBtn.setAttribute('title', dark ? T.toLight : T.toDark);
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      store('dl-theme', next);
      paintTheme();
    });
  }
  paintTheme();

  /* ---------- menu ---------- */
  var menuBtn = $('#menuBtn');
  var nav = $('#nav');
  if (menuBtn && nav) {
    menuBtn.setAttribute('aria-label', T.menu);
    var setMenu = function (open) {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
    });
  }

  /* ---------- opening hours, Cairo time ---------- */
  var DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var HOURS = { sun: [11, 23], mon: [11, 23], tue: [11, 23], wed: [11, 23], thu: [11, 23], fri: [16, 23], sat: [11, 23] };
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function digits(s) {
    if (lang === 'en') return s;
    return String(s).replace(/\d/g, function (d) { return AR_DIGITS[+d]; });
  }
  function cairoNow() {
    var parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Africa/Cairo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
    }).formatToParts(new Date());
    var o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return { day: String(o.weekday || '').toLowerCase().slice(0, 3), h: (+o.hour % 24) + (+o.minute) / 60 };
  }
  function clock(h) {
    var hour = h % 24;
    if (lang === 'en') {
      var hh = hour % 12 === 0 ? 12 : hour % 12;
      return hh + ':00 ' + (hour >= 12 ? 'PM' : 'AM');
    }
    var a = hour % 12 === 0 ? 12 : hour % 12;
    return digits(a) + (hour >= 12 ? ' م' : ' ص');
  }
  var openEl = $('#openNowText');
  var statusEl = $('#openNow');
  function paintHours() {
    if (!openEl) return;
    var now = cairoNow();
    var range = HOURS[now.day] || HOURS.sat;
    var msg;
    if (now.h >= range[0] && now.h < range[1]) {
      msg = T.openNow + clock(range[1]);
    } else if (now.h < range[0]) {
      msg = T.closedNow + T.today + clock(range[0]);
    } else {
      var i = DAYS.indexOf(now.day);
      var next = HOURS[DAYS[(i + 1) % 7]];
      msg = T.closedNow + T.tomorrow + clock(next[0]);
    }
    openEl.textContent = msg;
    if (statusEl) statusEl.classList.toggle('closed', !(now.h >= range[0] && now.h < range[1]));
    $$('.hours .row').forEach(function (row) {
      row.classList.toggle('today', row.getAttribute('data-day') === now.day);
    });
  }
  paintHours();
  setInterval(paintHours, 60000);

  /* ---------- enquiry ---------- */
  var form = $('#enqForm');
  var preview = $('#fPrev');
  var copyBtn = $('#copyBtn');

  function chosen(sel) {
    if (!sel) return '';
    var opt = sel.options[sel.selectedIndex];
    return opt && opt.value ? opt.textContent.replace(/\s+/g, ' ').trim() : '';
  }
  function buildMessage() {
    if (!form) return '';
    var item = chosen(form.item);
    var occ = chosen(form.occ);
    var coll = form.coll ? form.coll.options[form.coll.selectedIndex] : null;
    var collText = coll ? coll.textContent.trim() : '';
    var name = form.name ? form.name.value.trim() : '';
    var note = form.note ? form.note.value.trim() : '';
    var lines = [];
    if (lang === 'ar') {
      lines.push('السلام عليكم دار ليالي،');
      lines.push(item ? 'أريد الاستفسار عن: ' + item : 'أحتاج مساعدتكم في اختيار عطر.');
      if (occ) lines.push('المناسبة: ' + occ);
      if (collText) lines.push('الاستلام: ' + collText);
      if (note) lines.push('الرائحة التي أحبها: ' + note);
      if (name) lines.push('الاسم: ' + name);
    } else {
      lines.push('Hello Dar Layali,');
      lines.push(item ? "I'd like to ask about: " + item : 'I need help choosing a scent.');
      if (occ) lines.push('Occasion: ' + occ);
      if (collText) lines.push('Collection: ' + collText);
      if (note) lines.push('Scent I like: ' + note);
      if (name) lines.push('Name: ' + name);
    }
    return lines.join('\n');
  }
  function paintPreview() {
    if (preview) preview.textContent = buildMessage();
  }
  if (form) {
    form.addEventListener('input', paintPreview);
    form.addEventListener('change', paintPreview);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    paintPreview();
  }

  if (copyBtn) {
    copyBtn.textContent = T.copy;
    copyBtn.addEventListener('click', function () {
      var text = buildMessage();
      var done = function () {
        copyBtn.textContent = T.copied;
        copyBtn.classList.add('copied');
        setTimeout(function () { copyBtn.textContent = T.copy; copyBtn.classList.remove('copied'); }, 2200);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  /* product "ask" buttons preselect the item */
  $$('[data-pick]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var pick = btn.getAttribute('data-pick');
      if (form && form.item) {
        form.item.value = pick;
        paintPreview();
      }
      var target = $('#enquiry');
      if (!target) return;
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (form && form.name) {
        setTimeout(function () { try { form.name.focus({ preventScroll: true }); } catch (e) {} }, 450);
      }
    });
  });

  /* ---------- one reveal, once ---------- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduced) {
    var targets = $$('.hero-fig, .sec-head, .prod, .gift, .occ article, .steps li, .enq, .shop');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) {
      el.classList.add('rv');
      io.observe(el);
    });
    /* failsafe: nothing stays hidden if the observer never fires */
    setTimeout(function () {
      $$('.rv').forEach(function (el) { el.classList.add('in'); });
    }, 1200);
  }
})();
