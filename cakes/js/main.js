/* =========================================================================
   قطر الندى — Qatr El Nada
   Classic script (no modules) so the demo works opened straight from disk.
   ========================================================================= */
(function () {
  'use strict';

  var root = document.documentElement;
  var i18nEl = document.getElementById('i18n');
  var T = {};
  if (i18nEl) {
    try { T = JSON.parse(i18nEl.textContent); } catch (e) { T = {}; }
  }

  /* ---------- theme ---------- */
  var tBtn = document.querySelector('[data-theme-toggle]');
  var meta = document.querySelector('meta[name="theme-color"]');

  function syncTheme() {
    var light = root.getAttribute('data-theme') === 'light';
    if (tBtn) {
      tBtn.setAttribute('aria-pressed', String(light));
      tBtn.setAttribute('aria-label', light ? tBtn.dataset.labelDark : tBtn.dataset.labelLight);
    }
    if (meta) meta.setAttribute('content', light ? '#f7f2e9' : '#131110');
  }

  syncTheme();

  if (tBtn) {
    tBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked: lasts this page only */ }
      syncTheme();
    });
  }

  /* ---------- mobile nav ---------- */
  var nav = document.getElementById('nav');
  var nBtn = document.querySelector('[data-nav-toggle]');

  if (nav && nBtn) {
    var wide = window.matchMedia('(min-width: 62em)');
    var setNav = function (open) {
      nBtn.setAttribute('aria-expanded', String(open));
      nBtn.textContent = open ? (T.menuClose || 'إغلاق') : (T.menuOpen || 'القائمة');
      nav.hidden = !open && !wide.matches;
    };
    setNav(false);
    nBtn.addEventListener('click', function () {
      setNav(nBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nBtn.getAttribute('aria-expanded') === 'true') {
        setNav(false);
        nBtn.focus();
      }
    });
    var onWide = function () { setNav(false); };
    if (wide.addEventListener) wide.addEventListener('change', onWide);
    else if (wide.addListener) wide.addListener(onWide);
  }

  /* ---------- opening hours (Cairo time) ---------- */
  var HOURS = { 0: [10, 24], 1: [10, 24], 2: [10, 24], 3: [10, 24], 4: [10, 24], 5: [14, 24], 6: [10, 24] };
  var statusEl = document.querySelector('[data-status]');

  function cairoNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Cairo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
      }).formatToParts(new Date());
      var get = function (type) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return '';
      };
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      if (day < 0) throw new Error('day');
      return { day: day, hour: (parseInt(get('hour'), 10) % 24) + parseInt(get('minute'), 10) / 60 };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
    }
  }

  var now = cairoNow();
  var todayRow = document.querySelector('[data-day="' + now.day + '"]');
  if (todayRow) todayRow.setAttribute('aria-current', 'date');

  if (statusEl) {
    var span = HOURS[now.day] || [0, 0];
    var isOpen = now.hour >= span[0] && now.hour < span[1];
    statusEl.setAttribute('data-open', String(isOpen));
    var statusText = statusEl.querySelector('[data-status-text]');
    if (statusText) statusText.textContent = isOpen ? (T.open || '') : (T.closed || '');
  }

  /* ---------- order builder ---------- */
  var form = document.getElementById('order-form');
  var rows = [].slice.call(document.querySelectorAll('.row[data-name]'));
  var msg = document.getElementById('msg');
  var copyBtn = document.querySelector('[data-copy]');
  var qty = {};

  function money(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function chosen() {
    var out = [];
    rows.forEach(function (r) {
      var n = qty[r.dataset.name] || 0;
      if (n > 0) out.push({ name: r.dataset.name, price: Number(r.dataset.price), unit: r.dataset.unit, n: n });
    });
    return out;
  }

  function build() {
    var ls = chosen();
    var total = 0;
    var out = [T.hello || '', ''];

    if (ls.length) {
      ls.forEach(function (l) {
        total += l.price * l.n;
        out.push('• ' + l.name + ' × ' + l.n + ' (' + l.unit + ') — ' + money(l.price * l.n) + ' ' + T.currency);
      });
      out.push(T.total + ': ' + money(total) + ' ' + T.currency);
    } else {
      out.push('• ' + T.custom);
    }

    if (form && form.elements) {
      var keys = ['name', 'occasion', 'date', 'method', 'area', 'note'];
      var extra = [];
      keys.forEach(function (k) {
        var el = form.elements[k];
        var val = el && el.value ? String(el.value).trim() : '';
        if (val) extra.push(T.fields[k] + ': ' + val);
      });
      if (extra.length) {
        out.push('');
        out = out.concat(extra);
      }
    }

    return out.join('\n');
  }

  function render() {
    rows.forEach(function (r) {
      var n = qty[r.dataset.name] || 0;
      r.classList.toggle('is-picked', n > 0);
      var st = r.querySelector('[data-stepper]');
      if (st) {
        st.setAttribute('data-qty', String(n));
        var out = st.querySelector('[data-qty-out]');
        if (out) out.textContent = String(n);
      }
    });
    if (msg) msg.textContent = build();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]');
    if (!b) return;
    var row = b.closest('.row');
    if (!row || !row.dataset.name) return;
    var k = row.dataset.name;
    qty[k] = Math.max(0, (qty[k] || 0) + Number(b.dataset.step));
    render();
  });

  function copy() {
    if (!msg) return;
    var text = msg.textContent;

    var done = function () {
      if (!copyBtn) return;
      if (!copyBtn.dataset.label) copyBtn.dataset.label = copyBtn.textContent;
      copyBtn.textContent = T.copied || 'OK';
      window.setTimeout(function () { copyBtn.textContent = copyBtn.dataset.label; }, 2000);
    };

    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { /* leave the text visible to copy by hand */ }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  if (form) {
    var dateEl = form.elements['date'];
    if (dateEl) {
      var soon = new Date(Date.now() + 2 * 864e5);
      dateEl.min = soon.toISOString().slice(0, 10);
    }
    form.addEventListener('input', function () { if (msg) msg.textContent = build(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      copy();
    });
  }

  render();

  /* ---------- one quiet reveal ---------- */
  var revealEls = [].slice.call(document.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }
})();
