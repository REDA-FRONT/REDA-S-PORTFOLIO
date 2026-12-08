/* ---------------------------------------------------------------------------
   Language + theme.
   Arabic is the default direction; English flips lang, dir and every string.
   Both choices persist in localStorage.
   --------------------------------------------------------------------------- */
(function () {
  'use strict';

  var root = document.documentElement;
  var cfg = window.SITE_CONFIG || {};
  var LS_LANG = 'rm-lang';
  var LS_THEME = 'rm-theme';

  var COPY = {
    ar: {
      'meta.title': 'رضا محمد — مواقع سريعة لمحلات صغيرة في مصر',
      'meta.description': 'مبرمج مواقع في القاهرة. مواقع عربية وإنجليزية سريعة لمحلات الكيك والعود والعسل وملابس الأطفال، والطلب كله على إنستجرام.',

      'a11y.skip': 'تخطَّ إلى المحتوى',
      'brand.home': 'رضا محمد، الصفحة الرئيسية',
      'brand.name': 'رضا',
      'brand.role': 'مواقع لمحلات',
      'nav.label': 'أقسام الصفحة',
      'nav.work': 'الشغل',
      'nav.how': 'الطريقة',
      'nav.get': 'اللي بتاخده',
      'lang.label': 'اللغة',
      'theme.toLight': 'التبديل إلى الوضع الفاتح',
      'theme.toDark': 'التبديل إلى الوضع الداكن',

      'hero.eyebrow': 'مطور مواقع · القاهرة',
      'hero.title': 'محلك يستاهل موقع يبيع، مش صفحة إنستجرام بس.',
      'hero.lead': 'أنا رضا. أبني مواقع عربية وإنجليزية سريعة لمحلات صغيرة: كيك، عود، عسل، وملابس أطفال. الطلب كله بيروح على إنستجرام، والملفات بتبقى ملكك.',
      'hero.proof': 'خمسة مواقع مفتوحة دلوقتي، من غير ما تسيب رقمك.',
      'cta.whatsapp': 'كلّمني على إنستجرام',
      'cta.work': 'شوف الشغل',
      'index.1': 'قطر الندى',
      'index.2': 'دار ليالي',
      'index.3': 'سدرة سيناء',
      'index.4': 'توت',
      'index.5': 'Vocalis',

      'work.eyebrow': '01 — الشغل',
      'work.title': 'خمسة مواقع، افتحهم بنفسك',
      'work.note': 'كل واحدة منهم محل صغير زي محلك. افتح أي واحدة على موبايلك وشوف بنفسك.',

      'card.cakes.title': 'قطر الندى',
      'card.cakes.tag': 'كيك وحلويات · المعادي',
      'card.cakes.note': 'حجز كيك مع قائمة أسعار ومواعيد العمل. محل صغير بيبان فخم.',
      'card.oud.title': 'دار ليالي',
      'card.oud.tag': 'عود وبخور · كوربة',
      'card.oud.note': 'شرح لكل ريحة قبل ما تشتري. الصفحة بتبيع الإحساس قبل السعر.',
      'card.honey.title': 'سدرة سيناء',
      'card.honey.tag': 'عسل · سانت كاترين',
      'card.honey.note': 'عسل من منحل واحد، مواعيد توصيل واضحة، والطلب على إنستجرام.',
      'card.kids.title': 'توت',
      'card.kids.tag': 'ملابس أطفال · دجلة',
      'card.kids.note': 'مقاسات بالسنتيمتر للأطفال. المشكلة اللي كل أم بتقابلها في المتجر.',
      'card.vocalis.tag': 'موقع منتج · إنجليزي · شغال',
      'card.vocalis.note': 'موقع منتج إنجليزي شغال على النت. نفس المستوى، بلغة تانية.',
      'card.open': 'افتح الموقع',
      'card.openNew': 'افتح في تاب جديد',

      'alt.cakesDesktop': 'موقع قطر الندى للكيك على الكمبيوتر: صفحة فاتحة، صورة تورتة شوكولاتة، عنوان عربي كبير، وقائمة أسعار بخطوط رفيعة.',
      'alt.cakesMobile': 'نفس الموقع على الموبايل: العنوان والأزرار والصورة تحت بعض بعرض الشاشة.',
      'alt.oudDesktop': 'موقع دار ليالي للعود على الكمبيوتر: خلفية داكنة، صورة زجاجة عود على جمر، عنوان سيريف كبير، وقائمة روائح بأسعارها.',
      'alt.oudMobile': 'دار ليالي على الموبايل: الصورة والعنوان وقائمة الروائح تحت بعض بعرض الشاشة.',
      'alt.honeyDesktop': 'موقع سدرة سيناء للعسل على الكمبيوتر: صورة برطمان عسل بشكل قوس، عنوان كبير، وقائمة أنواع العسل بأسعارها.',
      'alt.honeyMobile': 'سدرة سيناء على الموبايل: صورة البرطمان والعنوان وقائمة العسل تحت بعض بعرض الشاشة.',
      'alt.kidsDesktop': 'موقع توت لملابس الأطفال على الكمبيوتر: صورة طفلة بشكل قوس، عنوان كبير عن المقاس، وشبكة منتجات بأسعارها.',
      'alt.kidsMobile': 'توت على الموبايل: الصورة والعنوان وشبكة المنتجات تحت بعض بعرض الشاشة.',
      'alt.vocalisDesktop': 'موقع Vocalis على الكمبيوتر: واجهة بنفسجية داكنة مع موجات صوت وبيانات حالة المحادثة.',
      'alt.vocalisMobile': 'Vocalis على الموبايل: نفس الواجهة البنفسجية بعرض الشاشة.',

      'how.eyebrow': '02 — الطريقة',
      'how.title': 'من رسالة إنستجرام لموقع على النت',
      'how.s1.title': 'نتكلم على إنستجرام',
      'how.s1.body': 'عشر دقايق: إيه اللي بتبيعه، صورك، أسعارك، ومواعيدك.',
      'how.s2.title': 'تشوف التصميم قبل الكود',
      'how.s2.body': 'صفحة كاملة على موبايلك، ونعدّلها لغاية ما ترتاح.',
      'how.s3.title': 'الموقع يطلع على اسمك',
      'how.s3.body': 'الدومين والاستضافة على اسمك، والملفات تتسلملك كلها.',

      'get.eyebrow': '03 — اللي بتاخده',
      'get.title': 'اللي بيدخل في أي موقع أعمله',
      'get.1': 'عربي وإنجليزي في نفس الموقع، والتبديل بزرار واحد.',
      'get.2': 'الطلب على إنستجرام، من غير سلة شرا ولا فورمات طويلة.',
      'get.3': 'الموبايل الأول: الصفحة تفتح بسرعة على نت ضعيف.',
      'get.4': 'صورك وأسعارك ومواعيدك، بشكل تقدر تحدّثه بنفسك.',
      'get.5': 'الملفات ملكك: الكود والدومين على اسمك، مش مربوطين بيا.',

      'close.eyebrow': 'الخطوة الأولى',
      'close.title': 'ابعتلي صورة من صفحتك على إنستجرام.',
      'close.note': 'وأنا أقولك في رسالة واحدة إيه اللي ينفع يتحسن، وإيه اللي مش محتاج تصرف عليه.',
      'close.cta': 'افتح إنستجرام',
      'close.small': 'الرسالة بتوصل عليّا مباشرة.',

      'foot.name': 'رضا محمد',
      'foot.role': 'مواقع عربية وإنجليزية لمحلات صغيرة · القاهرة',
      'foot.wa': 'إنستجرام',
      'foot.top': 'فوق'
    },

    en: {
      'meta.title': 'Reda Mohammed — fast websites for small shops in Egypt',
      'meta.description': 'Web developer in Cairo. Fast Arabic and English websites for cake, oud, honey and kids\u2019 clothing shops, with orders straight to Instagram.',

      'a11y.skip': 'Skip to content',
      'brand.home': 'Reda Mohammed, home',
      'brand.name': 'Reda',
      'brand.role': 'sites for shops',
      'nav.label': 'Sections',
      'nav.work': 'Work',
      'nav.how': 'Process',
      'nav.get': 'What you get',
      'lang.label': 'Language',
      'theme.toLight': 'Switch to light theme',
      'theme.toDark': 'Switch to dark theme',

      'hero.eyebrow': 'Web developer \u00b7 Cairo',
      'hero.title': 'Your shop deserves a site that sells, not just an Instagram page.',
      'hero.lead': "I\u2019m Reda. I build fast Arabic and English sites for small shops: cakes, oud, honey, kids\u2019 clothes. Orders go straight to Instagram, and the files are yours to keep.",
      'hero.proof': 'Five sites, open right now. No email required.',
      'cta.whatsapp': 'Message me on Instagram',
      'cta.work': 'See the work',
      'index.1': 'Qatr El Nada',
      'index.2': 'Dar Layali',
      'index.3': 'Sidrat Sinai',
      'index.4': 'Toot',
      'index.5': 'Vocalis',

      'work.eyebrow': '01 \u2014 The work',
      'work.title': 'Five sites. Open them yourself.',
      'work.note': 'Every one of them is a small shop like yours. Open any of them on your phone.',

      'card.cakes.title': 'Qatr El Nada',
      'card.cakes.tag': 'Cakes and pastry \u00b7 Maadi',
      'card.cakes.note': 'Cake orders with a price list and opening hours. A small kitchen that looks expensive.',
      'card.oud.title': 'Dar Layali',
      'card.oud.tag': 'Oud and bakhoor \u00b7 Korba',
      'card.oud.note': 'Every scent described before you buy. The page sells the feeling first.',
      'card.honey.title': 'Sidrat Sinai',
      'card.honey.tag': 'Honey \u00b7 St. Catherine',
      'card.honey.note': 'Single-origin honey, clear delivery times, and ordering through Instagram.',
      'card.kids.title': 'Toot',
      'card.kids.tag': 'Kids\u2019 clothing \u00b7 Degla',
      'card.kids.note': 'Sizing in centimetres for kids. The problem every mother has in a shop.',
      'card.vocalis.tag': 'Product site \u00b7 English \u00b7 live',
      'card.vocalis.note': 'A live product site in English. Same standard, another language.',
      'card.open': 'Open the site',
      'card.openNew': 'Open in a new tab',

      'alt.cakesDesktop': 'Qatr El Nada cake site on desktop: a light editorial page, a chocolate cake photograph, a large Arabic headline and a hairline price list.',
      'alt.cakesMobile': 'The same site on mobile: headline, buttons and photograph stacked full width.',
      'alt.oudDesktop': 'Dar Layali oud site on desktop: a near-black page, an oud bottle on smouldering wood, a large serif headline and a scent list with prices.',
      'alt.oudMobile': 'Dar Layali on mobile: photograph, headline and scent list stacked full width.',
      'alt.honeyDesktop': 'Sidrat Sinai honey site on desktop: an arched photograph of a honey jar, a large headline and a hairline list of honeys with prices.',
      'alt.honeyMobile': 'Sidrat Sinai on mobile: jar photograph, headline and honey list stacked full width.',
      'alt.kidsDesktop': 'Toot kids clothing site on desktop: an arched photograph of a child, a large headline about the right size, and a product grid with prices.',
      'alt.kidsMobile': 'Toot on mobile: photograph, headline and product grid stacked full width.',
      'alt.vocalisDesktop': 'Vocalis site on desktop: a dark violet interface with audio waveforms and conversation state labels.',
      'alt.vocalisMobile': 'Vocalis on mobile: the same violet interface full width.',

      'how.eyebrow': '02 \u2014 The process',
      'how.title': 'From an Instagram message to a live site',
      'how.s1.title': 'We talk on Instagram',
      'how.s1.body': 'Ten minutes: what you sell, your photos, your prices and your hours.',
      'how.s2.title': 'You see the design before the code',
      'how.s2.body': 'A full page on your phone, revised until it feels right.',
      'how.s3.title': 'The site goes live under your name',
      'how.s3.body': 'Domain and hosting in your name. All the files are handed to you.',

      'get.eyebrow': '03 \u2014 What you get',
      'get.title': 'What every site includes',
      'get.1': 'Arabic and English in one site, one button to switch.',
      'get.2': 'Orders go straight to Instagram. No cart, no long forms.',
      'get.3': 'Mobile first, so it opens fast on a weak connection.',
      'get.4': 'Your photos, prices and hours, in a layout you can update yourself.',
      'get.5': 'The files are yours: code and domain in your name, not tied to me.',

      'close.eyebrow': 'First step',
      'close.title': 'Send me a photo of your Instagram page.',
      'close.note': "I\u2019ll tell you in one message what\u2019s worth fixing, and what you don\u2019t need to spend on.",
      'close.cta': 'Open Instagram',
      'close.small': 'Messages come straight to me.',

      'foot.name': 'Reda Mohammed',
      'foot.role': 'Arabic and English sites for small shops \u00b7 Cairo',
      'foot.wa': 'Instagram',
      'foot.top': 'Top'
    }
  };

  var textNodes = document.querySelectorAll('[data-i18n]');
  var altNodes = document.querySelectorAll('[data-i18n-alt]');
  var ariaNodes = document.querySelectorAll('[data-i18n-aria-label]');
  var langButtons = document.querySelectorAll('.seg-btn');
  var themeButton = document.getElementById('theme-toggle');
  var waLinks = document.querySelectorAll('[data-wa]');
  var metaDesc = document.querySelector('meta[name="description"]');
  var ogTitle = document.querySelector('meta[property="og:title"]');
  var ogDesc = document.querySelector('meta[property="og:description"]');
  var ogLocale = document.querySelector('meta[property="og:locale"]');

  var current = {
    lang: root.getAttribute('lang') === 'en' ? 'en' : 'ar',
    theme: root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
  };

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) {}
  }

  function waHref() {
    var handle = String((cfg && cfg.instagram) || '').replace(/^@+/, '').trim();
    return 'https://instagram.com/' + handle;
  }

  function applyLang(lang) {
    var dict = COPY[lang] || COPY.ar;
    current.lang = lang;

    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'en' ? 'ltr' : 'rtl');

    textNodes.forEach(function (node) {
      var value = dict[node.getAttribute('data-i18n')];
      if (typeof value === 'string') node.textContent = value;
    });

    altNodes.forEach(function (node) {
      var value = dict[node.getAttribute('data-i18n-alt')];
      if (typeof value === 'string') node.setAttribute('alt', value);
    });

    ariaNodes.forEach(function (node) {
      var value = dict[node.getAttribute('data-i18n-aria-label')];
      if (typeof value === 'string') node.setAttribute('aria-label', value);
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === lang));
    });

    waLinks.forEach(function (link) { link.setAttribute('href', waHref(lang)); });

    document.title = dict['meta.title'];
    if (metaDesc) metaDesc.setAttribute('content', dict['meta.description']);
    if (ogTitle) ogTitle.setAttribute('content', dict['meta.title']);
    if (ogDesc) ogDesc.setAttribute('content', dict['meta.description']);
    if (ogLocale) ogLocale.setAttribute('content', lang === 'en' ? 'en_US' : 'ar_EG');

    applyThemeLabel();
    store(LS_LANG, lang);
  }

  function applyThemeLabel() {
    if (!themeButton) return;
    var dict = COPY[current.lang] || COPY.ar;
    var light = current.theme === 'light';
    themeButton.setAttribute('aria-pressed', String(light));
    themeButton.setAttribute('aria-label', light ? dict['theme.toDark'] : dict['theme.toLight']);
  }

  function applyTheme(theme) {
    current.theme = theme;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#faf7f1' : '#0c0b0a');
    applyThemeLabel();
    store(LS_THEME, theme);
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-lang');
      if (lang && lang !== current.lang) applyLang(lang);
    });
  });

  if (themeButton) {
    themeButton.addEventListener('click', function () {
      applyTheme(current.theme === 'light' ? 'dark' : 'light');
    });
  }

  /* Scroll reveals: one quiet rise per block, once. */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Screenshots fade in once decoded, so nothing pops mid-scroll. */
  document.querySelectorAll('.shot').forEach(function (img) {
    if (img.complete && img.naturalWidth) {
      img.classList.add('is-loaded');
    } else {
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });
      img.addEventListener('error', function () { img.classList.add('is-loaded'); });
    }
  });

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  applyLang(current.lang);
  applyTheme(current.theme);

  window.__rmReady = true;
  root.classList.remove('boot');
  root.classList.remove('fallback');
})();
