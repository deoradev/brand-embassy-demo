/* Home page motion: the 3D shoebox, scroll scenes, marquee. Only transforms and opacity, so phones stay smooth.
   SHOPIFY: assets/motion.js, loaded only by the home template. */
(function () {
  "use strict";
  if (!window.BE) return;
  var B = BE, $ = B.$, $$ = B.$$, hero = $("[data-hero]"), H = document.documentElement;
  if (!hero) return;
  var rig = $("[data-rig]", hero), spin = $("[data-spin]", hero), shoe = $("[data-shoe]", hero), stage = $("[data-stage]", hero);
  var list = JSON.parse($("[data-hero-data]", hero).textContent), at = 0, busy = false;

  /* ---------- open the next box ---------- */
  function show(n) {
    var s = list[n], p = B.find(s.id), top = $(".top", shoe);
    shoe.style.setProperty("--ar", s.ar); shoe.style.setProperty("--size", s.size);
    $$(".edge", shoe).forEach(function (e) { e.src = s.edge; }); top.src = s.img; top.alt = s.name;
    $("[data-hero-name]", hero).textContent = s.name; $("[data-hero-price]", hero).textContent = B.inr(p.price);
    $("[data-hero-link]", hero).href = B.url(p, s.c);
  }
  function ready(n) { var i = new Image(), j = new Image(); i.src = list[n].img; j.src = list[n].edge; return i.decode ? Promise.race([i.decode().catch(function () {}), new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve(); }
  function next() {
    if (busy) return; busy = true; at = (at + 1) % list.length;
    var load = ready(at); load.then(function () { ready((at + 1) % list.length); });
    if (B.calm || !spin.animate) { show(at); busy = false; return; }
    rig.classList.add("closed");
    setTimeout(function () {
      load.then(function () {
        show(at);
        spin.animate([{ transform: "none" }, { transform: "translate3d(0,-46px,0) rotateY(180deg)", offset: .5 }, { transform: "rotateY(360deg)" }], { duration: 720, easing: "cubic-bezier(.5,0,.2,1)" }).onfinish = function () { rig.classList.remove("closed"); setTimeout(function () { busy = false; }, 500); };
      });
    }, 640);
  }

  /* ---------- drag or move the mouse to turn the box ---------- */
  var RX = -17, RY = -24, tx = RX, ty = RY, x = RX, y = RY, raf = 0, sy = 0, down = null, moved = 0;
  function frame() {
    x += (tx - x) * .12; y += (ty - y) * .12;
    rig.style.transform = "rotateX(" + x.toFixed(2) + "deg) rotateY(" + (y + sy).toFixed(2) + "deg)";
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .05 ? requestAnimationFrame(frame) : 0;
  }
  function wake() { if (!raf) raf = requestAnimationFrame(frame); }
  if (!B.calm) {
    stage.addEventListener("pointerdown", function (e) { down = { x: e.clientX, y: ty }; moved = 0; });
    addEventListener("pointermove", function (e) {
      if (down) { var d = e.clientX - down.x; moved = Math.max(moved, Math.abs(d)); ty = Math.max(-80, Math.min(40, down.y + d * .45)); wake(); }
      else if (e.pointerType === "mouse" && scrollY < innerHeight) { ty = RY + (e.clientX / innerWidth - .5) * 34; tx = RX - (e.clientY / innerHeight - .5) * 14; wake(); }
    }, { passive: true });
    ["pointerup", "pointercancel"].forEach(function (n) { addEventListener(n, function () { if (down) { down = null; ty = RY; tx = RX; wake(); } }); });
  }
  $$("[data-next]", hero).forEach(function (b) { b.addEventListener("click", function () { if (moved > 8) { moved = 0; return; } next(); }); });

  /* first visit: the box opens once */
  if (!B.calm && !H.classList.contains("seen")) {
    rig.classList.add("closed"); setTimeout(function () { rig.classList.remove("closed"); setTimeout(function () { ready(1); }, 900); }, 1350);
  } else ready(1);
  if (B.calm) return;

  /* ---------- scroll scenes: measured once, one rAF, off-screen scenes cost nothing ---------- */
  var ha = $("[data-ha]"), hb = $("[data-hb]"), ghost = $("[data-ghost]"), show3 = $("[data-show]"), sshoe = $("[data-show-shoe]"), glow = $("[data-glow]"), lines = $$("[data-line]"), end = $("[data-show-end]"), stack = $$("[data-stack]"), mq = $("[data-marquee]");
  var m = {}, tick = 0, ly = scrollY, lt = performance.now(), mqA, slow;
  function measure() { var t = function (e) { return e.getBoundingClientRect().top + scrollY; }; m = { h: innerHeight, w: innerWidth, hero: hero.offsetHeight, st: t(show3), sh: show3.offsetHeight, sb: t(stack[0].parentNode), sl: stack[0].offsetHeight + 18 }; paint(); }
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, ease = function (v) { return 1 - Math.pow(1 - v, 3); };
  function paint() {
    tick = 0; var s = scrollY;
    if (s < m.hero) {
      var p = s / m.hero;
      ha.style.transform = "translate3d(" + (-p * 46).toFixed(2) + "%,0,0)"; hb.style.transform = "translate3d(" + (p * 46).toFixed(2) + "%,0,0)";
      ghost.style.transform = "translate3d(" + (-p * 40 - 4).toFixed(2) + "%,0,0)"; sy = -p * 70; wake();
      hero.classList.remove("off");
    } else hero.classList.add("off");
    var q = (s - m.st + m.h * .5) / (m.sh - m.h * .5);
    if (q > -.4 && q < 1.4) {
      q = clamp(q); var e = ease(clamp(q * 1.35)), z = clamp((q - .62) / .2);
      sshoe.style.transform = "translate3d(0," + ((1 - e) * 30 + 9 - z * 8).toFixed(2) + "vh,0) rotate(" + (-58 + e * 58).toFixed(2) + "deg) scale(" + (.55 + e * .5 - z * .1).toFixed(3) + ")";
      glow.style.transform = "scale(" + (.25 + e * .9).toFixed(3) + ")"; glow.style.opacity = (.25 + e * .75).toFixed(2);
      lines.forEach(function (l, i) { var k = 1 - ease(clamp(q * 2.7 - i * .3)); l.style.transform = "translate3d(" + ((i % 2 ? 1 : -1) * k * 110).toFixed(2) + "%,0,0)"; });
      end.style.transform = "translate3d(0," + ((1 - ease(z)) * 260).toFixed(1) + "px,0)"; end.style.visibility = z > .01 ? "visible" : "hidden";
    }
    if (s > m.sb - m.h && s < m.sb + m.sl * 4) stack.forEach(function (c, i) { if (i === stack.length - 1) return; var k = clamp((s - (m.sb + i * m.sl)) / m.sl); c.style.transform = "scale(" + (1 - k * .07).toFixed(4) + ")"; });
    if (!mqA && mq.getAnimations) mqA = mq.getAnimations()[0];
    var now = performance.now(), v = Math.abs(s - ly) / Math.max(8, now - lt); ly = s; lt = now;
    if (mqA) { mqA.playbackRate = 1 + Math.min(6, v * 2.2); clearTimeout(slow); slow = setTimeout(function () { mqA.playbackRate = 1; }, 160); }
  }
  addEventListener("scroll", function () { if (!tick) tick = requestAnimationFrame(paint); }, { passive: true });
  var rw = innerWidth; addEventListener("resize", function () { if (innerWidth !== rw || innerWidth > 900) { rw = innerWidth; measure(); } });
  addEventListener("load", measure); measure();

  /* home "All shoes" chips */
  var chips = $$("[data-home-chips] button"), rail = $("#allRail");
  chips.forEach(function (c) { c.addEventListener("click", function () { chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c); }); $$(".card", rail).forEach(function (k) { k.hidden = c.dataset.t !== "all" && k.dataset.type !== c.dataset.t; }); rail.scrollLeft = 0; rail.beMeasure(); }); });
})();
