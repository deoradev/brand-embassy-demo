/* Bag page + checkout page.
   There is no server behind this site, so an order is real only once the customer sends it on WhatsApp.
   The copy says so. Nothing here ever claims "order placed" or "paid".
   SHOPIFY: bag -> main-cart section. Checkout -> Shopify checkout (delete this file). */
(function () {
  "use strict";
  if (!window.BE) return;
  var $ = BE.$, $$ = BE.$$, Bag = BE.Bag, inr = BE.inr, esc = BE.esc, ST = BE_STORE;
  var empty = '<div class="empty"><h2>Your bag is empty</h2><p>Pick a shoe and tap your size.</p><a class="btn btn-red btn-xl" href="shop.html">Shop shoes</a></div>';
  function offer() {
    return Bag.code ? '<div class="offer on"><span><b>' + ST.offerCode + " code is on.</b><br>" + ST.offerPercent + '% off your first order.</span><button type="button" class="rm" data-code="0">Remove</button></div>'
      : '<div class="offer"><span><b>First order?</b><br>Get ' + ST.offerPercent + "% off with code " + ST.offerCode + '.</span><button type="button" class="btn btn-red" data-code="1">Use code</button></div>';
  }

  /* ---------- bag ---------- */
  var view = $("[data-bag-view]");
  function drawBag() {
    if (!Bag.items.length) { view.innerHTML = empty; return; }
    view.innerHTML = Bag.items.map(function (i, n) {
      var p = BE.find(i.id), k = p.colours[i.c];
      return '<article class="item"><a href="' + BE.url(p, i.c) + '"><img src="' + BE.photo(k.photos[0], 240) + '" width="104" height="104" alt="' + esc(p.name) + '"></a><div><h2>' + esc(p.name) + '</h2><p class="kind">' + esc(k.name) + '</p>' +
        '<div class="item-row"><label>Size <select data-n="' + n + '" data-size aria-label="Size for ' + esc(p.name) + '">' + p.sizes.map(function (s) { return '<option value="' + s + '"' + (s === i.size ? " selected" : "") + (k.soldOut.indexOf(s) >= 0 ? " disabled" : "") + ">UK " + s + "</option>"; }).join("") + "</select></label>" +
        '<div class="qty" role="group" aria-label="Pairs"><button type="button" data-n="' + n + '" data-q="-1" aria-label="One less"' + (i.qty < 2 ? " disabled" : "") + ">−</button><output>" + i.qty + '</output><button type="button" data-n="' + n + '" data-q="1" aria-label="One more"' + (i.qty > 9 ? " disabled" : "") + ">+</button></div></div>" +
        '<div class="item-row"><span class="item-price">' + inr(p.price * i.qty) + '</span><button type="button" class="rm" data-n="' + n + '" data-rm>Remove</button></div></div></article>';
    }).join("") + offer() + BE.sumsHTML(Bag.sums(Bag.items)) +
      '<div class="stack-btns"><a class="btn btn-red btn-xl" href="checkout.html">Checkout</a><a class="btn btn-line btn-xl" target="_blank" rel="noopener" href="' + BE.wa(["Hello Brand Embassy! I want to order:"].concat(BE.orderLines(Bag.items), "I will send my name and address here.").join("\n")) + '">Order on WhatsApp</a></div>';
  }
  if (view) {
    view.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var n = +b.dataset.n;
      if (b.dataset.code) { Bag.code = b.dataset.code === "1"; if (Bag.code) BE.toast("Code " + ST.offerCode + " is on"); }
      else if (b.dataset.q) Bag.items[n].qty = Math.min(10, Math.max(1, Bag.items[n].qty + +b.dataset.q));
      else if ("rm" in b.dataset) { BE.toast(BE.find(Bag.items[n].id).name + " removed"); Bag.items.splice(n, 1); }
      Bag.save(); drawBag(); var f = b.dataset.q && $('[data-n="' + n + '"][data-q="' + b.dataset.q + '"]', view); if (f && !f.disabled) f.focus({ preventScroll: true });
    });
    view.addEventListener("change", function (e) {
      if (!("size" in e.target.dataset)) return; var it = Bag.items.splice(+e.target.dataset.n, 1)[0]; it.size = +e.target.value;
      var same = Bag.items.find(function (x) { return x.id === it.id && x.c === it.c && x.size === it.size; });
      if (same) same.qty = Math.min(10, same.qty + it.qty); else Bag.items.splice(+e.target.dataset.n, 0, it);
      Bag.save(); drawBag();
    });
    document.addEventListener("be:refresh", drawBag); drawBag();
  }

  /* ---------- checkout ---------- */
  var co = $("[data-checkout]"); if (!co) return;
  var form = $("[data-form]"), ready = $("[data-ready]"), main = $("[data-co-main]");
  var single = new URLSearchParams(location.search).get("now") ? BE.clean(BE.read(sessionStorage, "be-now")) : null;
  var items = function () { return single ? [single] : Bag.items; };
  function drawSum() {
    var l = items(); main.hidden = !l.length || !ready.hidden; $("[data-co-empty]").hidden = !!l.length; if (!l.length) return;
    $("[data-sum]").innerHTML = l.map(function (i) { var p = BE.find(i.id), k = p.colours[i.c]; return '<div class="line"><img src="' + BE.photo(k.photos[0], 160) + '" alt=""><span><b>' + esc(p.name) + "</b><br>" + esc(k.name) + ", UK " + i.size + ", " + i.qty + (i.qty > 1 ? " pairs" : " pair") + "</span><b>" + inr(p.price * i.qty) + "</b></div>"; }).join("") + offer() + BE.sumsHTML(Bag.sums(l));
    $("[data-pay-total]").textContent = inr(Bag.sums(l).tot);
  }
  $("[data-sum]").addEventListener("click", function (e) { var b = e.target.closest("[data-code]"); if (b) { Bag.code = b.dataset.code === "1"; Bag.save(); drawSum(); } });

  /* payment options follow data/store.js */
  if (ST.cashOnDelivery === false) $("[data-cod]").remove();
  $$("[data-needs]").forEach(function (m) { var k = m.dataset.needs; if (k === "cod" ? ST.cashOnDelivery === true : ST.paymentLinks[k]) m.remove(); });

  var RULES = {
    name: function (v) { return v.length < 3 ? "Write your full name." : ""; },
    phone: function (v) { var d = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, ""); return /^[6-9]\d{9}$/.test(d) ? "" : "Write your 10-digit mobile number."; },
    pin: function (v) { return /^[1-9]\d{5}$/.test(v.replace(/\s/g, "")) ? "" : "Write your 6-digit PIN code."; },
    address: function (v) { return v.length < 8 ? "Write your house number, street and area." : ""; },
    city: function (v) { return v.length < 2 ? "Write your city or town." : ""; },
    state: function (v) { return v ? "" : "Choose your state."; }
  };
  function check(k) {
    var el = form.elements[k], m = RULES[k](el.value.trim()), e = $("#" + k + "-e");
    e.textContent = m; e.hidden = !m; el.setAttribute("aria-invalid", !!m); el.closest(".field").classList.toggle("bad", !!m); return !m;
  }
  var keep = BE.read(sessionStorage, "be-form") || {};
  Object.keys(RULES).forEach(function (k) {
    var el = form.elements[k]; if (keep[k]) el.value = keep[k];
    el.addEventListener("blur", function () { if (el.value.trim()) check(k); });
    el.addEventListener("input", function () { if (el.getAttribute("aria-invalid") === "true") check(k); $("[data-form-err]").hidden = true; });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = Object.keys(RULES).filter(function (k) { return !check(k); }), fe = $("[data-form-err]");
    fe.hidden = !bad.length;
    if (bad.length) { fe.textContent = bad.length === 1 ? "Please fix 1 box above." : "Please fix " + bad.length + " boxes above."; var f = form.elements[bad[0]]; f.focus({ preventScroll: true }); f.closest(".field").scrollIntoView({ block: "center", behavior: BE.calm ? "auto" : "smooth" }); return; }
    var v = {}; Object.keys(RULES).forEach(function (k) { v[k] = form.elements[k].value.trim(); }); BE.write(sessionStorage, "be-form", v); finish(v, form.elements.pay.value);
  });

  function finish(v, pay) {
    var l = items(), tot = Bag.sums(l).tot, PAY = { upi: "UPI", card: "Card", cod: "Cash on Delivery" }, link = ST.paymentLinks[pay], ph = v.phone.replace(/\D/g, "").slice(-10);
    var addr = v.name + "\n" + v.address + "\n" + v.city + ", " + v.state + " " + v.pin + "\nPhone: " + ph;
    var msg = ["Hello Brand Embassy! This is my order:"].concat(BE.orderLines(l), "", "Payment: " + PAY[pay], "", "Deliver to:", addr).join("\n");
    var step2 = pay === "cod" ? (ST.cashOnDelivery ? "<h3>2. Pay when it arrives</h3><p>Keep " + inr(tot) + ' ready in cash.</p>' : "<h3>2. Payment</h3><p class=\"note\">We will confirm the payment details with you on WhatsApp.</p>")
      : "<h3>2. Pay " + inr(tot) + " by " + PAY[pay] + "</h3>" + (link ? '<a class="btn btn-red btn-xl" href="' + esc(link) + '" target="_blank" rel="noopener">Pay ' + inr(tot) + "</a>" : '<p class="note">We will share the ' + PAY[pay] + " payment details with you on WhatsApp.</p>");
    ready.innerHTML = '<h2>Almost done</h2><p class="addr">' + esc(addr) + '</p><ol><li><h3>1. Send us your order</h3><p>WhatsApp opens with everything filled in. Just press send. Your order is not placed until you send it.</p><a class="btn btn-wa btn-xl" data-send href="' + BE.wa(msg) + '" target="_blank" rel="noopener">Send order on WhatsApp</a></li><li>' + step2 + '</li></ol><button type="button" class="link" data-edit>Change my details</button><button type="button" class="link" data-clear hidden>I sent it. Empty my bag</button>';
    ready.hidden = false; main.hidden = true; scrollTo(0, 0); ready.tabIndex = -1; ready.focus({ preventScroll: true });
  }
  ready.addEventListener("click", function (e) {
    if (e.target.closest("[data-send]")) $("[data-clear]", ready).hidden = false;
    if (e.target.closest("[data-edit]")) { ready.hidden = true; drawSum(); scrollTo(0, 0); }
    if (e.target.closest("[data-clear]")) { if (single) { try { sessionStorage.removeItem("be-now"); } catch (x) {} } else Bag.items = []; Bag.code = false; Bag.save(); location.href = "index.html"; }
  });
  document.addEventListener("be:refresh", drawSum); drawSum();
})();
