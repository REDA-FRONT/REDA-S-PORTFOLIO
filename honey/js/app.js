(function () {
  var root = document.documentElement;
  var isAr = root.lang === "ar";

  /* theme */
  var themeBtn = document.getElementById("theme");
  function themeLabel() {
    var dark = root.getAttribute("data-theme") === "dark";
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", dark ? "true" : "false");
      themeBtn.setAttribute("aria-label", dark
        ? (isAr ? "الوضع الفاتح" : "Light theme")
        : (isAr ? "الوضع الداكن" : "Dark theme"));
    }
  }
  if (themeBtn) {
    themeLabel();
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("sidra-theme", next); } catch (e) {}
      themeLabel();
    });
  }

  /* mobile menu */
  var menu = document.getElementById("menu");
  var nav = document.getElementById("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    });
  }

  /* order form */
  var form = document.getElementById("order-form");
  var out = document.getElementById("preview");
  var note = document.getElementById("copy-note");
  var copyBtn = document.getElementById("copy");

  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  function message() {
    var item = document.getElementById("f-item");
    var qtyEl = document.getElementById("f-qty");
    if (!item || !out) return "";
    var label = (item.options[item.selectedIndex].textContent || "").split(" — ")[0];
    var price = Number(item.options[item.selectedIndex].getAttribute("data-price")) || 0;
    var qty = Math.max(1, Math.min(50, parseInt(qtyEl && qtyEl.value, 10) || 1));
    var name = (document.getElementById("f-name").value || "").trim();
    var city = (document.getElementById("f-city").value || "").trim();
    var extra = (document.getElementById("f-note").value || "").trim();
    var total = price * qty;

    if (isAr) {
      var ar = ["السلام عليكم، عايز أطلب من سدرة سيناء:", "- " + qty + " × " + label,
        "الإجمالي: " + fmt(total) + " ج.م (قبل التوصيل)",
        "الاسم: " + (name || "…"), "المدينة: " + (city || "…")];
      if (extra) ar.push("ملاحظات: " + extra);
      return ar.join("\n");
    }
    var en = ["Hello, I would like to order from Sidrat Sinai:", "- " + qty + " x " + label,
      "Total: " + fmt(total) + " EGP (before delivery)",
      "Name: " + (name || "..."), "City: " + (city || "...")];
    if (extra) en.push("Notes: " + extra);
    return en.join("\n");
  }

  function render() { if (out) out.textContent = message(); }

  if (form) {
    ["f-name", "f-city", "f-item", "f-qty", "f-note"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.addEventListener("input", render); el.addEventListener("change", render); }
    });
    render();
  }

  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function say(msg) {
    if (!note) return;
    note.textContent = msg;
    window.clearTimeout(say._t);
    say._t = window.setTimeout(function () { note.textContent = ""; }, 4000);
  }

  function selectMessage() {
    if (!out) return;
    try {
      var range = document.createRange();
      range.selectNodeContents(out);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = message();
      var done = isAr ? "تم النسخ. الصقه في رسالة إنستجرام." : "Copied. Paste it into an Instagram DM.";
      var fail = isAr ? "النسخ التلقائي ممنوع هنا. الرسالة محددة، اضغط Ctrl+C." : "Automatic copy is blocked here. The message is selected, press Ctrl+C.";
      function fallback() { selectMessage(); say(fail); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { say(done); }, function () {
          if (legacyCopy(text)) { say(done); } else { fallback(); }
        });
      } else if (legacyCopy(text)) {
        say(done);
      } else {
        fallback();
      }
    });
  }

  /* one scroll reveal, runs once */
  var targets = document.querySelectorAll(".sec__head, .products, .shelf, .gifts, .origin, .facts, .order, .site-footer .foot");
  if ("IntersectionObserver" in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          seen.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add("reveal");
      seen.observe(el);
    });
  }
})();
