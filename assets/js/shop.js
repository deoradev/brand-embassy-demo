/* Shop page: search, type, size, price sort. Everything happens in place, no reload.
   SHOPIFY: works as-is on up to 50 products per page; beyond that use Shopify's Search & Discovery filters. */
(function () {
  "use strict";
  if (!window.BE) return;
  var $ = BE.$, $$ = BE.$$, grid = $("[data-grid]"), cards = $$(".card", grid), order = cards.slice(), input = $("#search"), sort = $("[data-sort]");
  var u = new URLSearchParams(location.search), S = { q: u.get("q") || "", type: u.get("type") || "all", size: +u.get("size") || 0, sort: u.get("sort") || "" };
  if (!$('[data-type="' + CSS.escape(S.type) + '"].chip')) S.type = "all";
  input.value = S.q; sort.value = S.sort; if (sort.value !== S.sort) { S.sort = ""; sort.value = ""; }
  function draw(first) {
    var from = first || BE.calm ? null : new Map(cards.filter(function (c) { return !c.hidden; }).map(function (c) { return [c, c.getBoundingClientRect()]; })), n = 0;
    var by = order.slice(); if (S.sort) by.sort(function (a, b) { var d = BE.find(a.dataset.id).price - BE.find(b.dataset.id).price; return (S.sort === "up" ? d : -d) || order.indexOf(a) - order.indexOf(b); });
    by.forEach(function (c) {
      var p = BE.find(c.dataset.id), ok = (S.type === "all" || p.type === S.type) && BE.match(p, S.q) && (!S.size || c.dataset.sizes.split(",").indexOf(String(S.size)) >= 0);
      c.hidden = !ok; if (ok) n++;
    });
    if (by.some(function (c, i) { return grid.children[i] !== c; })) grid.append.apply(grid, by);
    if (from) by.forEach(function (c) { if (c.hidden || !c.animate) return; var a = from.get(c), b = c.getBoundingClientRect(); if (b.top > innerHeight + 200) return;
      c.animate(a ? [{ transform: "translate(" + (a.left - b.left) + "px," + (a.top - b.top) + "px)" }, { transform: "none" }] : [{ transform: "scale(.86)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" }); });
    $("[data-shop-count]").textContent = n + (n === 1 ? " shoe" : " shoes") + (S.size ? " in size UK " + S.size : "");
    $("[data-empty]").hidden = n > 0;
    $$(".chip[data-type]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.type === S.type); });
    $$(".mini").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.size === S.size); });
    var o = new URLSearchParams(); if (S.q) o.set("q", S.q); if (S.type !== "all") o.set("type", S.type); if (S.size) o.set("size", S.size); if (S.sort) o.set("sort", S.sort);
    history.replaceState(null, "", location.pathname + (o.toString() ? "?" + o : ""));
  }
  function top() { var g = grid.getBoundingClientRect().top + scrollY - 200; if (scrollY > g + 40) scrollTo({ top: Math.max(0, g), behavior: "instant" }); }
  input.addEventListener("input", function () { S.q = input.value; draw(); top(); });
  sort.addEventListener("change", function () { S.sort = sort.value; draw(); top(); });
  $$(".chip[data-type]").forEach(function (b) { b.addEventListener("click", function () { S.type = b.dataset.type; draw(); top(); }); });
  $$(".mini").forEach(function (b) { b.addEventListener("click", function () { S.size = S.size === +b.dataset.size ? 0 : +b.dataset.size; draw(); top(); }); });
  $("[data-reset]").addEventListener("click", function () { S = { q: "", type: "all", size: 0, sort: "" }; input.value = ""; sort.value = ""; draw(); });
  document.querySelector("[data-open-search]").addEventListener("click", function (e) { e.preventDefault(); scrollTo(0, 0); input.focus(); });
  var on = $('.chip[aria-pressed="true"]'); draw(true);
  on = $('.chip[data-type][aria-pressed="true"]'); if (on && S.type !== "all") on.parentNode.scrollLeft = on.offsetLeft - 20;
  if (location.hash === "#search") input.focus();
})();
