/* Product page: gallery, zoom, colour, size, quantity, buy.
   SHOPIFY: colour + size -> variant id, then the normal product form. */
(function () {
  "use strict";
  if (!window.BE) return;
  var $ = BE.$, $$ = BE.$$, root = $("[data-product]"), p = BE.find(root.dataset.product); if (!p) return;
  var gal = $("[data-gal]"), thumbs = $("[data-thumbs]"), count = $("[data-gal-count]"), S = { c: 0, size: 0, qty: 1 }, tick = 0;
  function src(f) { return 'src="' + BE.photo(f, 1080) + '" srcset="' + [540, 720, 1080, 1600].map(function (w) { return BE.photo(f, w) + " " + w + "w"; }).join(", ") + '" sizes="(max-width:900px) 100vw, 56vw"'; }
  function mark() { tick = 0; var i = Math.round(gal.scrollLeft / gal.clientWidth), t = thumbs.children; count.textContent = (i + 1) + " / " + t.length; for (var n = 0; n < t.length; n++) n === i ? t[n].setAttribute("aria-current", "true") : t[n].removeAttribute("aria-current"); if (t[i]) thumbs.scrollTo({ left: t[i].offsetLeft - 90, behavior: "smooth" }); }
  gal.addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(mark); }, { passive: true });
  thumbs.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) gal.scrollTo({ left: Array.prototype.indexOf.call(thumbs.children, b) * gal.clientWidth, behavior: BE.calm ? "auto" : "smooth" }); });

  function colour(i, first) {
    S.c = i; var k = p.colours[i];
    if (!first || i) {
      gal.innerHTML = k.photos.map(function (f, n) { return '<button type="button" class="gal-slide" data-zoom aria-label="Zoom photo ' + (n + 1) + '"><img ' + src(f) + ' width="1080" height="1080" alt="' + BE.esc(p.name + ", " + k.name + ", photo " + (n + 1)) + '"' + (n ? ' loading="lazy"' : "") + "></button>"; }).join("");
      thumbs.innerHTML = k.photos.map(function (f, n) { return '<button type="button" aria-label="Photo ' + (n + 1) + '"><img src="' + BE.photo(f, 160) + '" alt=""></button>'; }).join("");
      gal.scrollLeft = 0; mark();
      if (!first && !BE.calm && gal.animate) gal.animate([{ opacity: .2, transform: "scale(1.04)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "ease-out" });
    }
    if (k.soldOut.indexOf(S.size) >= 0) S.size = 0;
    draw();
  }
  function draw() {
    var k = p.colours[S.c];
    $("[data-colour-name]").textContent = k.name;
    $$("[data-colour]").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.colour === S.c); });
    $$("[data-size]", root).forEach(function (b) { var s = +b.dataset.size, out = k.soldOut.indexOf(s) >= 0; b.disabled = out; b.setAttribute("aria-label", "Size " + s + (out ? ", sold out" : "")); b.setAttribute("aria-pressed", s === S.size); });
    $("[data-qty]").textContent = S.qty; $('[data-q="-1"]', root).disabled = S.qty < 2; $('[data-q="1"]', root).disabled = S.qty > 9;
    $("[data-stick-info]").textContent = S.size ? k.name + ", size " + S.size : "Pick your size";
    if (S.size) $("[data-size-err]").hidden = true;
    var t = p.price * S.qty;
    $("[data-wa-order]").href = BE.wa("Hello Brand Embassy! I want to order:\n" + p.name + "\nColour: " + k.name + (S.size ? "\nSize: UK " + S.size : "\nSize: please help me choose") + "\nPairs: " + S.qty + "\nTotal: " + BE.inr(t) + "\nFirst order with code " + BE_STORE.offerCode + ": " + BE.inr(BE.off(t)));
  }
  function need() { if (S.size) return true; var box = $("[data-size-box]"); $("[data-size-err]").hidden = false; box.scrollIntoView({ block: "center", behavior: BE.calm ? "auto" : "smooth" }); BE.shake($(".sizes", box)); return false; }
  function item() { return { id: p.id, c: S.c, size: S.size, qty: S.qty }; }

  root.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.colour) colour(+b.dataset.colour);
    else if (b.dataset.size) { S.size = +b.dataset.size; draw(); }
    else if (b.dataset.q) { S.qty = Math.min(10, Math.max(1, S.qty + +b.dataset.q)); draw(); }
    else if ("buyNow" in b.dataset) { if (need()) BE.buyNow(item()); }
    else if ("add" in b.dataset) { if (need()) { BE.Bag.add(item()); BE.toast("Added to bag: size " + S.size + ", " + p.colours[S.c].name); BE.fly($("[data-colour='" + S.c + "'] img")); } }
    else if ("zoom" in b.dataset) zoom($("img", b));
  });
  $("[data-stick-buy]").addEventListener("click", function () { if (need()) BE.buyNow(item()); });

  /* sticky buy strip appears once the big buttons are off screen */
  var stick = $("[data-stick]");
  if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { var r = es[0]; stick.hidden = r.isIntersecting || scrollY < 200; }, { rootMargin: "0px 0px -90px 0px" }).observe($("[data-main-buy]"));

  /* full-screen zoom: drag or scroll around the photo */
  var z;
  function zoom(img) {
    z = z || BE.dialog("zoom", "Zoomed photo");
    var i = Array.prototype.indexOf.call(gal.children, img.parentNode);
    z.el.innerHTML = '<div class="zoom-pan"><img src="' + BE.photo(p.colours[S.c].photos[i], 2000) + '" alt="' + BE.esc(img.alt) + '"></div><button type="button" class="round" data-close aria-label="Close zoom">' + BE.icon.x + "</button><p>Drag to look around</p>";
    z.open(); var pan = $(".zoom-pan", z.el), im = $("img", pan), d = null; im.width = im.height = 2000;
    pan.scrollLeft = (pan.scrollWidth - pan.clientWidth) / 2; pan.scrollTop = (pan.scrollHeight - pan.clientHeight) / 2;
    pan.onpointerdown = function (e) { if (e.pointerType === "mouse") { d = { x: e.clientX, y: e.clientY, l: pan.scrollLeft, t: pan.scrollTop }; e.preventDefault(); } };
    pan.onpointermove = function (e) { if (d) { pan.scrollLeft = d.l - e.clientX + d.x; pan.scrollTop = d.t - e.clientY + d.y; } };
    pan.onpointerup = pan.onpointerleave = function () { d = null; };
  }
  var c = parseInt(new URLSearchParams(location.search).get("c"), 10); colour(p.colours[c] ? c : 0, true);
})();
