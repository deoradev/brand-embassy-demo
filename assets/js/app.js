/* Brand Embassy: shared code for every page. No libraries.
   SHOPIFY: Bag -> /cart/add.js, /cart/change.js. Quick-buy sheet, search, rails stay as they are. */
(function () {
  "use strict";
  var D = document, H = D.documentElement, PRODUCTS = window.BE_PRODUCTS || [], STORE = window.BE_STORE || {}, IMG = window.BE_IMG;
  var REL = D.body.dataset.rel || "", calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var inr = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var find = function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); };
  var off = function (n) { return Math.round(n * (1 - STORE.offerPercent / 100)); };
  var photo = function (f, w) { return IMG + f + "?width=" + w; };
  var url = function (p, c) { return REL + "products/" + p.id + ".html" + (c ? "?c=" + c : ""); };
  var wa = function (t) { return "https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(t); };
  var icon = { x: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.400 5 12 10.600 17.600 5 19 6.400 13.400 12 19 17.600 17.600 19 12 13.400 6.400 19 5 17.600 10.600 12 5 6.400z"/></svg>' };
  var read = function (box, k) { try { return JSON.parse(box.getItem(k)); } catch (e) { return null; } };
  var write = function (box, k, v) { try { box.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- bag (saved on this phone) ---------- */
  function clean(i) {
    var p = i && find(i.id); if (!p) return null;
    var c = +i.c || 0; if (!p.colours[c]) c = 0;
    if (p.sizes.indexOf(+i.size) < 0) return null;
    return { id: p.id, c: c, size: +i.size, qty: Math.min(10, Math.max(1, parseInt(i.qty, 10) || 1)) };
  }
  var Bag = {
    items: [],
    load: function () { var a = read(localStorage, "be-bag"); Bag.items = (Array.isArray(a) ? a : []).map(clean).filter(Boolean); Bag.code = read(localStorage, "be-code") === STORE.offerCode; },
    save: function () { write(localStorage, "be-bag", Bag.items); write(localStorage, "be-code", Bag.code ? STORE.offerCode : null); Bag.count(); },
    add: function (it) {
      it = clean(it); if (!it) return;
      var same = Bag.items.find(function (x) { return x.id === it.id && x.c === it.c && x.size === it.size; });
      if (same) same.qty = Math.min(10, same.qty + it.qty); else Bag.items.push(it);
      Bag.save();
    },
    sums: function (items) {
      var sub = items.reduce(function (s, i) { return s + find(i.id).price * i.qty; }, 0), tot = Bag.code ? off(sub) : sub;
      return { sub: sub, less: sub - tot, tot: tot };
    },
    count: function () {
      var n = Bag.items.reduce(function (s, i) { return s + i.qty; }, 0);
      $$("[data-bag-count]").forEach(function (e) { e.textContent = n; e.hidden = !n; });
    }
  };
  try { Bag.load(); } catch (e) { Bag.items = []; }

  function sumsHTML(s) {
    return '<div class="sums"><div><span>Subtotal</span><span>' + inr(s.sub) + "</span></div>" +
      (Bag.code ? '<div class="minus"><span>' + STORE.offerCode + " code, " + STORE.offerPercent + "% off</span><span>−" + inr(s.less) + "</span></div>" : "") +
      "<div><span>Delivery</span><span>" + (s.tot >= STORE.freeDeliveryFrom ? "Free" : "Ask us") + '</span></div><div class="tot"><span>Total</span><span>' + inr(s.tot) + "</span></div></div>";
  }
  function orderLines(items) {
    var s = Bag.sums(items), out = items.map(function (i, n) {
      var p = find(i.id); return (n + 1) + ". " + p.name + ", " + p.colours[i.c].name + ", size UK " + i.size + ", " + i.qty + (i.qty > 1 ? " pairs" : " pair") + ": " + inr(p.price * i.qty);
    });
    if (Bag.code) out.push("Code " + STORE.offerCode + ": −" + inr(s.less));
    out.push("Total: " + inr(s.tot)); return out;
  }

  /* ---------- small helpers ---------- */
  var toastEl = D.createElement("div"), tt; toastEl.className = "toast"; toastEl.setAttribute("role", "status"); D.body.appendChild(toastEl);
  function toast(m) { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("on"); }, 2600); }
  function shake(el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
  function fly(img) {
    var to = $$("[data-bag-icon]").filter(function (e) { return e.offsetWidth; }).pop(), done = function () { $$("[data-bag-count]").forEach(function (c) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }); };
    if (calm || !img || !to || !img.animate) return done();
    var a = img.getBoundingClientRect(), b = to.getBoundingClientRect(), f = D.createElement("img"), s = Math.min(a.width, 190);
    f.src = img.currentSrc || img.src; f.className = "fly"; f.alt = "";
    f.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (a.left + (a.width - s) / 2) + "px;top:" + Math.max(20, a.top) + "px"; D.body.appendChild(f);
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (Math.max(20, a.top) + s / 2);
    f.animate([{ transform: "none" }, { transform: "translate(" + dx * .3 + "px," + (dy * .3 - 120) + "px) scale(.7) rotate(-14deg)", offset: .45 }, { transform: "translate(" + dx + "px," + dy + "px) scale(.08) rotate(20deg)", opacity: .6 }], { duration: 720, easing: "cubic-bezier(.5,0,.3,1)" }).onfinish = function () { f.remove(); done(); };
  }
  function dialog(cls, label) {
    var d = D.createElement("dialog"); d.className = cls; d.setAttribute("aria-label", label); D.body.appendChild(d);
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    d.addEventListener("close", function () { H.style.overflow = ""; });
    return { el: d, open: function () { if (!d.open) { d.showModal(); H.style.overflow = "hidden"; } }, close: function () { d.close(); } };
  }
  function buyNow(it) { write(sessionStorage, "be-now", clean(it)); location.href = REL + "checkout.html?now=1"; }

  /* ---------- quick buy: colour, size, done ---------- */
  var quick, Q;
  function openQuick(id, size, c) {
    var p = find(id); if (!p) return false;
    quick = quick || dialog("sheet", "Buy this shoe");
    Q = { p: p, c: c || 0, size: size || 0, qty: 1 };
    if (Q.size && p.colours[Q.c].soldOut.indexOf(Q.size) >= 0) Q.size = 0;
    drawQuick(); quick.open(); quick.el.scrollTop = 0; return true;
  }
  function drawQuick() {
    var p = Q.p, k = p.colours[Q.c];
    quick.el.innerHTML = '<button type="button" class="round" data-close aria-label="Close">' + icon.x + '</button>' +
      '<div class="q-top"><img src="' + photo(k.photos[0], 360) + '" width="116" height="116" alt=""><div><h2>' + esc(p.name) + '</h2><p class="kind">' + esc(p.kind) + '</p><p class="price">' + inr(p.price * Q.qty) + "</p></div></div>" +
      '<fieldset class="opt"><legend>Colour: <b>' + esc(k.name) + '</b></legend><div class="swatches">' + p.colours.map(function (x, i) { return '<button type="button" class="swatch" data-c="' + i + '" aria-pressed="' + (i === Q.c) + '" aria-label="' + esc(x.name) + '"><img src="' + photo(x.photos[1] || x.photos[0], 160) + '" alt=""></button>'; }).join("") + "</div></fieldset>" +
      '<fieldset class="opt"><legend>Pick your size <span>(UK)</span></legend><div class="sizes">' + p.sizes.map(function (s) { return '<button type="button" class="size" data-s="' + s + '" aria-pressed="' + (s === Q.size) + '"' + (k.soldOut.indexOf(s) >= 0 ? ' disabled aria-label="Size ' + s + ', sold out"' : "") + ">" + s + "</button>"; }).join("") + '</div><p class="err" hidden>Tap your size first.</p></fieldset>' +
      '<div class="opt opt-qty"><span>How many pairs?</span><div class="qty"><button type="button" data-q="-1" aria-label="One less"' + (Q.qty < 2 ? " disabled" : "") + ">−</button><output>" + Q.qty + '</output><button type="button" data-q="1" aria-label="One more"' + (Q.qty > 9 ? " disabled" : "") + ">+</button></div></div>" +
      '<p class="first"><b>' + inr(off(p.price * Q.qty)) + '</b> on your first order, code <b class="code">' + STORE.offerCode + "</b></p>" +
      '<div class="buy-btns"><button type="button" class="btn btn-red btn-xl" data-go="now">Buy Now</button><button type="button" class="btn btn-black" data-go="bag">Add to Bag</button></div>' +
      '<p class="tiny">Inspired design. Not an authentic product of the original designer brand.</p>';
  }
  D.addEventListener("click", function (e) {
    if (quick && quick.el.contains(e.target)) {
      var b = e.target.closest("button"); if (!b) return;
      var keep = null;
      if (b.dataset.c) { Q.c = +b.dataset.c; if (Q.p.colours[Q.c].soldOut.indexOf(Q.size) >= 0) Q.size = 0; keep = '[data-c="' + Q.c + '"]'; }
      else if (b.dataset.s) { Q.size = +b.dataset.s; keep = '[data-s="' + Q.size + '"]'; }
      else if (b.dataset.q) { Q.qty = Math.min(10, Math.max(1, Q.qty + +b.dataset.q)); keep = '[data-q="' + b.dataset.q + '"]'; }
      else if (b.dataset.go) {
        if (!Q.size) { var er = $(".err", quick.el); er.hidden = false; shake($(".sizes", quick.el)); er.scrollIntoView({ block: "center", behavior: "smooth" }); return; }
        var it = { id: Q.p.id, c: Q.c, size: Q.size, qty: Q.qty };
        if (b.dataset.go === "now") return buyNow(it);
        Bag.add(it); quick.close(); toast("Added to bag: " + Q.p.name + ", size " + Q.size); fly($('.card[data-id="' + Q.p.id + '"] img'));
        return;
      }
      if (keep) { drawQuick(); var n = $(keep, quick.el); if (n && !n.disabled) n.focus({ preventScroll: true }); }
      return;
    }
    var size = e.target.closest("[data-quick]"), buy = e.target.closest("[data-buy]");
    if (size || buy) { var card = e.target.closest(".card"); if (openQuick(card.dataset.id, size ? +size.dataset.quick : 0)) e.preventDefault(); return; }
    if (e.target.closest("[data-open-search]")) { if (D.querySelector("[data-shop]")) return; e.preventDefault(); openSearch(); return; }
    if (e.target.closest("[data-size-guide]")) { e.preventDefault(); openSizes(); return; }
    var cp = e.target.closest("[data-copy]");
    if (cp) { var ok = function () { toast("Code " + STORE.offerCode + " copied. Use it in your bag."); }; if (navigator.clipboard) navigator.clipboard.writeText(STORE.offerCode).then(ok, function () { toast("Your code is " + STORE.offerCode); }); else toast("Your code is " + STORE.offerCode); return; }
    /* tapped product photo grows into the product page */
    var a = e.target.closest('a[href*="products/"]'), wrap = a && a.closest(".card,.hit"), im = wrap && $("img", wrap);
    if (im && !e.metaKey && !e.ctrlKey) { $$("[data-vt]").forEach(function (x) { x.style.viewTransitionName = ""; }); H.classList.add("vt-off"); im.style.viewTransitionName = "shoe"; im.dataset.vt = 1; }
  });

  /* ---------- search, from the header of every page ---------- */
  var srch;
  function match(p, q) {
    var hay = (p.name + " " + p.kind + " " + p.type + " " + p.about + " " + p.colours.map(function (c) { return c.name; }).join(" ")).toLowerCase();
    return q.toLowerCase().trim().split(/\s+/).every(function (w) { return !w || hay.indexOf(w) >= 0 || (w.length > 3 && hay.indexOf(w.replace(/s$/, "")) >= 0); });
  }
  function openSearch() {
    if (!srch) {
      srch = dialog("srch", "Search shoes");
      srch.el.innerHTML = '<div class="srch-in"><div class="srch-top"><label class="field-search"><span class="vh">Search shoes</span><input type="search" placeholder="Search shoes" autocomplete="off" enterkeyhint="search"></label><button type="button" class="round" data-close aria-label="Close search">' + icon.x + '</button></div><div class="chips">' + ["Boots", "Running", "Sneakers", "Black", "White", "Brown"].map(function (w) { return '<button type="button" class="chip" data-w="' + w + '">' + w + "</button>"; }).join("") + '</div><div data-hits aria-live="polite"></div></div>';
      var inp = $("input", srch.el), hits = $("[data-hits]", srch.el);
      var draw = function () {
        var q = inp.value, l = PRODUCTS.filter(function (p) { return match(p, q); });
        hits.innerHTML = l.length ? l.map(function (p) {
          var c = 0, ws = q.toLowerCase().trim().split(/\s+/); p.colours.some(function (k, i) { if (ws.some(function (w) { return w.length > 2 && k.name.toLowerCase().indexOf(w) >= 0; })) { c = i; return true; } });
          return '<a class="hit" href="' + url(p, c) + '"><img src="' + photo(p.colours[c].photos[0], 240) + '" width="82" height="82" alt=""><span><b>' + esc(p.name) + "</b><small>" + esc(p.kind) + "</small></span><strong>" + inr(p.price) + "</strong></a>";
        }).join("") : '<p class="srch-none">No shoes match “' + esc(q) + '”. Try “boots” or “black”.</p>';
      };
      inp.addEventListener("input", draw);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); location.href = REL + "shop.html?q=" + encodeURIComponent(inp.value); } });
      srch.el.addEventListener("click", function (e) { var w = e.target.closest("[data-w]"); if (w) { inp.value = w.dataset.w; draw(); } });
      draw();
    }
    srch.open(); $("input", srch.el).focus();
  }

  /* ---------- size finder: numbers from the store's own size guide ---------- */
  var ROWS = [[6, 24.6], [7, 25.5], [8, 26.3], [9, 27.1], [10, 28]], sizeDlg;
  function wireFinder(root) {
    $$("[data-finder]", root).forEach(function (f) {
      var i = $("input", f), draw = function () {
        var cm = +i.value, r = ROWS.find(function (x) { return cm <= x[1] + .001; });
        $("[data-cm]", f).textContent = cm.toFixed(1) + " cm";
        $("[data-finder-out]", f).innerHTML = cm < 23.8 ? "That is smaller than our sizes. <b>Ask us</b>" : r ? "Your size is <b>UK " + r[0] + "</b>" : "That is bigger than our sizes. <b>Ask us</b>";
      };
      i.addEventListener("input", draw); draw();
    });
  }
  function openSizes() {
    if (!sizeDlg) {
      sizeDlg = dialog("sheet", "Find my size");
      sizeDlg.el.innerHTML = '<button type="button" class="round" data-close aria-label="Close">' + icon.x + '</button><h2 class="mid">Find my size</h2><div class="finder" data-finder><label>Foot length: <output data-cm></output><input type="range" min="23" max="28.5" step="0.1" value="25.5"></label><p class="finder-out" data-finder-out aria-live="polite"></p></div><ol class="measure"><li>Stand on a sheet of paper.</li><li>Mark your heel and your longest toe.</li><li>Measure between the two marks in cm.</li></ol><table class="tbl"><thead><tr><th>UK</th><th>Foot length</th></tr></thead><tbody>' + ROWS.map(function (r) { return "<tr><th>" + r[0] + "</th><td>" + r[1] + " cm</td></tr>"; }).join("") + "</tbody></table>";
      wireFinder(sizeDlg.el);
    }
    sizeDlg.open();
  }
  wireFinder(D);

  /* ---------- one place for prices and unconfirmed facts ---------- */
  $$("[data-price]").forEach(function (e) { var p = find(e.dataset.price); if (p) e.textContent = inr(p.price); });
  $$("[data-off]").forEach(function (e) { var p = find(e.dataset.off); if (p) e.textContent = inr(off(p.price)); });
  if (STORE.returnDays) $$('[data-fact="returns"]').forEach(function (e) { e.textContent = STORE.returnDays + " days to return"; });
  if (STORE.cashOnDelivery !== null) $$('[data-fact="cod"]').forEach(function (e) { e.textContent = STORE.cashOnDelivery ? "Yes. Choose Cash on Delivery at checkout." : "No. Please pay by UPI or card."; });

  /* ---------- swipe rows: snap, progress, count, arrows ---------- */
  $$("[data-rail]").forEach(function (r) {
    var ui = $('[data-rail-ui="' + r.id + '"]'), bar = $("i", ui), cnt = $(".rail-count", ui), btn = $$("button", ui), slides = $$("[data-slide]", r), flow = !calm && r.parentNode.classList.contains("rail-flow"), tick = 0, W = 0, step = 1, max = 1, vis;
    function measure() { vis = $$(":scope > *", r).filter(function (c) { return !c.hidden; }); W = r.clientWidth; max = Math.max(1, r.scrollWidth - W); step = vis.length > 1 ? vis[1].offsetLeft - vis[0].offsetLeft : W; draw(); }
    function draw() {
      tick = 0; var x = r.scrollLeft, n = vis.length, at = x >= max - 4 ? n : Math.min(n, Math.round(x / step) + 1);
      bar.style.transform = "scaleX(" + Math.max(1 / n, Math.min(1, (x + W) / (max + W))) + ")";
      cnt.textContent = at + " / " + n; btn[0].disabled = x < 4; btn[1].disabled = x >= max - 4;
      var i, c, d;
      if (slides.length) for (i = 0; i < slides.length; i++) { d = (i * step - x) / W; if (d > -1.2 && d < 1.2) slides[i].style.transform = "translate3d(" + (-d * 11) + "%,0,0)"; }
      if (flow) for (i = 0; i < n; i++) { c = vis[i]; d = Math.max(-1, Math.min(1.4, (i * step - x) / W)); c.style.transform = Math.abs(d) < .02 ? "" : "rotateY(" + (-d * 13).toFixed(2) + "deg) scale(" + (1 - Math.abs(d) * .06).toFixed(3) + ")"; }
    }
    r.addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(draw); }, { passive: true });
    btn.forEach(function (b) { b.addEventListener("click", function () { r.scrollBy({ left: +b.dataset.dir * step, behavior: calm ? "auto" : "smooth" }); }); });
    $$(":scope > *", r).forEach(function (c, i) { c.style.setProperty("--k", Math.min(i, 5)); });
    r.beMeasure = measure; new ResizeObserver(measure).observe(r); measure();
  });

  /* ---------- scroll entrances ---------- */
  if (!calm && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var t = e.target; io.unobserve(t); t.classList.add("in"); requestAnimationFrame(function () { t.classList.remove("wait"); }); setTimeout(function () { t.classList.add("done"); t.classList.remove("in"); if (t.beMeasure) t.beMeasure(); }, 1300); }); }, { rootMargin: "0px 0px -8% 0px" });
    $$("[data-stretch],[data-rail]:not(.rail-flow *),[data-steps]").forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight || e.closest(".rail-flow")) return; e.classList.add("wait"); io.observe(e); });
    $$("[data-steps] li").forEach(function (l, i) { l.style.setProperty("--k", i); });
  }

  /* header: page links tuck away while you scroll down, return when you scroll up */
  var head = $("[data-head]"), last = scrollY, ht = 0;
  addEventListener("scroll", function () { if (ht) return; ht = requestAnimationFrame(function () { ht = 0; var y = scrollY; if (Math.abs(y - last) < 8) return; H.classList.toggle("slim", y > last && y > 160); last = y; }); }, { passive: true });

  addEventListener("pageshow", function (e) { if (e.persisted) { H.classList.remove("vt-off"); Bag.load(); Bag.count(); $$("[data-vt]").forEach(function (x) { x.style.viewTransitionName = ""; }); D.dispatchEvent(new Event("be:refresh")); } });
  addEventListener("storage", function (e) { if (e.key === "be-bag") { Bag.load(); Bag.count(); D.dispatchEvent(new Event("be:refresh")); } });
  Bag.count();
  window.BE = { $: $, $$: $$, inr: inr, esc: esc, find: find, off: off, photo: photo, url: url, wa: wa, REL: REL, calm: calm, Bag: Bag, sumsHTML: sumsHTML, orderLines: orderLines, toast: toast, shake: shake, fly: fly, dialog: dialog, icon: icon, match: match, clean: clean, buyNow: buyNow, read: read, write: write };
  window.BE_READY = true;
})();
