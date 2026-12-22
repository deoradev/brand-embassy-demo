/* Brand Embassy demo — storefront logic
   SHOPIFY PORT: product rendering -> Liquid loops; bag -> Shopify cart (/cart/add.js);
   WhatsApp order stays as-is (works on Shopify too). */
(function () {
  "use strict";
  var PRODUCTS = window.BE_PRODUCTS || [];
  var STORE = window.BE_STORE || {};
  var bag = []; // {id, size, qty}
  try { bag = JSON.parse(localStorage.getItem("be-bag") || "[]"); } catch (e) { bag = []; }
  function saveBag() { try { localStorage.setItem("be-bag", JSON.stringify(bag)); } catch (e) {} }
  var selectedSize = {}; // cardKey -> size

  var inr = function (n) { return "₹" + n.toLocaleString("en-IN"); };
  var byId = function (id) { return PRODUCTS.find(function (p) { return p.id === id; }); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- toast ---------- */
  var toastEl = document.getElementById("toast"), toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  /* ---------- product card ---------- */
  function cardHTML(p, key) {
    var sizes = p.sizes.map(function (s) {
      return '<button type="button" class="size" data-size="' + s + '" aria-label="Size ' + s + '">' + s + "</button>";
    }).join("");
    return '' +
    '<article class="card" data-key="' + key + '" data-id="' + p.id + '">' +
      '<div class="ph">' + (p.best ? '<span class="tag">Best Seller</span>' : "") +
        '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + ' — ' + esc(p.plain) + '" loading="lazy"></div>' +
      '<div class="body">' +
        '<div class="plain">' + esc(p.plain) + '</div>' +
        '<h3>' + esc(p.name) + '</h3>' +
        '<div class="price">' + inr(p.price) + ' <small>tax included</small></div>' +
        (p.colours && p.colours.length
          ? '<div style="font-weight:700;color:var(--muted);font-size:15px">Rang: ' + esc(p.colours.join(" • ")) + '</div>' : "") +
        '<div class="size-label">Size chuno <span>(UK)</span></div>' +
        '<div class="sizes">' + sizes + '</div>' +
        '<button type="button" class="btn btn-red buy">Abhi Kharido <small>• Buy Now</small></button>' +
      '</div>' +
    '</article>';
  }

  function wireCard(card) {
    var key = card.dataset.key, id = card.dataset.id;
    card.querySelectorAll(".size").forEach(function (btn) {
      btn.addEventListener("click", function () {
        card.querySelectorAll(".size").forEach(function (b) { b.classList.remove("sel"); });
        btn.classList.add("sel");
        selectedSize[key] = +btn.dataset.size;
      });
    });
    card.querySelector(".buy").addEventListener("click", function () {
      var size = selectedSize[key];
      if (!size) {
        var row = card.querySelector(".sizes");
        row.classList.remove("shake"); void row.offsetWidth; row.classList.add("shake");
        toast("Pehle size chuno — 6, 7, 8, 9 ya 10 dabao");
        row.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      openBuy(byId(id), size);
    });
  }

  function renderGrid(el, list, prefix) {
    if (!list.length) {
      el.innerHTML = '<div class="empty-msg">Is type ke shoes abhi nahi hain.<br>Upar "Saare Shoes" dabao.</div>';
      return;
    }
    el.innerHTML = list.map(function (p, i) { return cardHTML(p, prefix + "-" + p.id + "-" + i); }).join("");
    el.querySelectorAll(".card").forEach(wireCard);
    el.scrollLeft = 0;
    updateSwipeUI(el);
  }

  /* ---------- filters ---------- */
  var TYPES = [
    { key: "all", label: "Saare Shoes" },
    { key: "sports", label: "Sports Shoes" },
    { key: "sneakers", label: "Sneakers" },
    { key: "boots", label: "Boots" },
    { key: "casual", label: "Casual Shoes" }
  ];
  var chipsEl = document.getElementById("filterChips");
  function renderChips(active) {
    chipsEl.innerHTML = TYPES.map(function (t) {
      var n = t.key === "all" ? PRODUCTS.length
        : PRODUCTS.filter(function (p) { return p.type === t.key; }).length;
      if (!n) return "";
      return '<button type="button" class="chip' + (t.key === active ? " active" : "") +
        '" data-filter="' + t.key + '">' + t.label + "<small>(" + n + ")</small></button>";
    }).join("");
    chipsEl.querySelectorAll(".chip").forEach(function (c) {
      c.addEventListener("click", function () { setFilter(c.dataset.filter); });
    });
  }
  function setFilter(key) {
    renderChips(key);
    var list = key === "all" ? PRODUCTS : PRODUCTS.filter(function (p) { return p.type === key; });
    renderGrid(document.getElementById("allGrid"), list, "all");
  }
  document.querySelectorAll("[data-filter-link]").forEach(function (a) {
    a.addEventListener("click", function () { setFilter(a.dataset.filterLink); });
  });

  /* ---------- reviews (short, from brandembassy.in) ---------- */
  var REVIEWS = [
    { text: "Quality excellent, size bilkul sahi, delivery smooth.", who: "Rahul Mehta", where: "Mumbai", stars: 5 },
    { text: "Jo pair chahiye tha wahi mila, packing bhi badhiya thi.", who: "Aarav Shah", where: "Pune", stars: 5 },
    { text: "Collection premium hai, order time par aa gaya.", who: "Neha Kapoor", where: "Bengaluru", stars: 5 },
    { text: "Shoes photo se bhi achhe lage, fit perfect tha.", who: "Karan Malhotra", where: "Delhi", stars: 5 },
    { text: "Browse se checkout tak sab easy tha. Phir se order karungi.", who: "Riya Sharma", where: "Hyderabad", stars: 4 }
  ];
  document.getElementById("reviewGrid").innerHTML = REVIEWS.slice(0, 3).map(function (r) {
    return '<article class="review" data-reveal><div class="stars">' +
      "★".repeat(r.stars) + "☆".repeat(5 - r.stars) + '</div><p>"' + esc(r.text) +
      '"</p><div class="who">' + esc(r.who) + '</div><div class="where">' + esc(r.where) + "</div></article>";
  }).join("");

  /* ---------- sheets ---------- */
  var overlay = document.getElementById("overlay");
  var buySheet = document.getElementById("buySheet");
  var bagSheet = document.getElementById("bagSheet");
  function showSheet(sheet) {
    overlay.classList.add("open"); sheet.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeSheets() {
    overlay.classList.remove("open");
    buySheet.classList.remove("open"); bagSheet.classList.remove("open");
    document.body.style.overflow = "";
  }
  overlay.addEventListener("click", closeSheets);
  document.querySelectorAll(".sheet-close").forEach(function (b) {
    b.addEventListener("click", closeSheets);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheets(); });

  function waLink(lines) {
    return "https://wa.me/" + STORE.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function openBuy(p, size) {
    var qty = 1;
    var el = document.getElementById("buySheetIn");
    function draw() {
      var total = p.price * qty;
      var afterCode = Math.round(total * 0.75);
      el.innerHTML =
        '<h3>Order Karo</h3><div class="sub">Ek minute lagega. Galti ho to WhatsApp par badal denge.</div>' +
        '<div class="prod-row"><img src="' + esc(p.image) + '" alt="">' +
          '<div><div class="plain" style="font-weight:800;color:var(--red);font-size:13px;letter-spacing:.1em;text-transform:uppercase">' + esc(p.plain) + '</div>' +
          '<strong style="font-size:21px">' + esc(p.name) + '</strong>' +
          '<div style="font-weight:700;color:var(--muted)">Size: UK ' + size + '</div>' +
          '<div class="pr">' + inr(p.price) + '</div></div></div>' +
        '<div style="font-weight:800;margin-bottom:8px">Kitne pair chahiye?</div>' +
        '<div class="qty"><button type="button" id="qMinus" aria-label="Kam karo">−</button>' +
          '<strong>' + qty + '</strong>' +
          '<button type="button" id="qPlus" aria-label="Zyada karo">+</button></div>' +
        '<div class="total"><span>Total</span><span>' + inr(total) + '</span></div>' +
        '<div class="discount-line"><span>FIRST code ke baad (25% OFF)</span><span>' + inr(afterCode) + '</span></div>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink([
            "Namaste Brand Embassy! Mujhe ye shoe order karna hai:",
            "Shoe: " + p.name + " (" + p.plain + ")",
            "Size: UK " + size,
            "Quantity: " + qty,
            "Total: " + inr(total),
            "FIRST code ke baad: " + inr(afterCode) + " (25% OFF)",
            "Mera naam aur address main yahi bhej raha hu."
          ]) + '">WhatsApp Par Order Karo</a>' +
        '<button type="button" class="btn btn-outline" id="addBagBtn">Bag Mein Daalo — Aur Shoes Dekho</button>' +
        '<a class="btn btn-black" target="_blank" rel="noopener" href="' + esc(p.url) + '">Website Par Buy Karo</a>' +
        '<div class="note">₹1,000+ par free delivery • 15 din trial • First order code: <b>FIRST</b></div>';
      el.querySelector("#qMinus").onclick = function () { if (qty > 1) { qty--; draw(); } };
      el.querySelector("#qPlus").onclick = function () { if (qty < 5) { qty++; draw(); } };
      el.querySelector("#addBagBtn").onclick = function () {
        addToBag(p.id, size, qty); closeSheets();
        toast("Bag mein daal diya ✓ Size UK " + size);
      };
    }
    draw();
    showSheet(buySheet);
  }

  /* ---------- bag ---------- */
  function addToBag(id, size, qty) {
    var found = bag.find(function (i) { return i.id === id && i.size === size; });
    if (found) found.qty += qty; else bag.push({ id: id, size: size, qty: qty });
    saveBag(); drawBagCount();
  }
  function bagTotal() {
    return bag.reduce(function (sum, i) { return sum + byId(i.id).price * i.qty; }, 0);
  }
  function drawBagCount() {
    var n = bag.reduce(function (s, i) { return s + i.qty; }, 0);
    ["bagCount", "bagCountMobile"].forEach(function (id) {
      var el = document.getElementById(id);
      el.textContent = n; el.hidden = n === 0;
    });
  }
  function openBag() {
    var el = document.getElementById("bagSheetIn");
    if (!bag.length) {
      el.innerHTML = '<h3>Bag Khaali Hai</h3><div class="sub">Pehle shoe chuno, size dabao, phir "Abhi Kharido".</div>' +
        '<a class="btn btn-red" href="#shoes" id="bagShopBtn">Shoes Dekho</a>';
      el.querySelector("#bagShopBtn").onclick = closeSheets;
    } else {
      var lines = ["Namaste Brand Embassy! Mujhe ye shoes order karne hain:"];
      var items = bag.map(function (i, idx) {
        var p = byId(i.id);
        lines.push((idx + 1) + ". " + p.name + " — Size UK " + i.size + " × " + i.qty + " = " + inr(p.price * i.qty));
        return '<div class="bag-item"><img src="' + esc(p.image) + '" alt="">' +
          '<div class="grow"><strong>' + esc(p.name) + '</strong>' +
          '<div style="color:var(--muted);font-weight:700">Size UK ' + i.size + ' • ' + i.qty + ' pair</div>' +
          '<strong>' + inr(p.price * i.qty) + '</strong></div>' +
          '<button type="button" class="rm" data-rm="' + idx + '">Hatao</button></div>';
      }).join("");
      lines.push("Total: " + inr(bagTotal()));
      lines.push("First order code: FIRST (25% OFF)");
      lines.push("Mera naam aur address main yahi bhej raha hu.");
      el.innerHTML = '<h3>Your Bag</h3><div class="sub">Sab sahi hai to neeche wala button dabao.</div>' +
        items +
        '<div class="total" style="margin-top:18px"><span>Total</span><span>' + inr(bagTotal()) + '</span></div>' +
        '<a class="btn btn-wa" target="_blank" rel="noopener" href="' + waLink(lines) + '">WhatsApp Par Order Karo</a>' +
        '<div class="note">₹1,000+ par free delivery • 15 din trial</div>';
      el.querySelectorAll("[data-rm]").forEach(function (b) {
        b.onclick = function () { bag.splice(+b.dataset.rm, 1); saveBag(); drawBagCount(); openBag(); };
      });
    }
    showSheet(bagSheet);
  }
  document.getElementById("openBag").addEventListener("click", openBag);
  document.getElementById("openBagMobile").addEventListener("click", openBag);

  /* ---------- copy code ---------- */
  document.getElementById("copyCode").addEventListener("click", function () {
    var done = function () { toast("Code copy ho gaya: FIRST ✓"); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText("FIRST").then(done, done);
    } else done();
  });

  /* ---------- marquee duplicate for loop ---------- */
  var track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML;

  /* ---------- animations ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function animateReveals(scope) {
    if (reduced || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    (scope || document).querySelectorAll("[data-reveal]:not(.revealed)").forEach(function (el) {
      el.classList.add("revealed");
      gsap.fromTo(el, { y: 44, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
  }
  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to("#heroGhost", {
      xPercent: -18, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to("#heroShoe", {
      y: 70, rotate: -2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to("#showcaseGhost", {
      xPercent: -22, ease: "none",
      scrollTrigger: { trigger: "#showcase", start: "top bottom", end: "bottom top", scrub: true }
    });
    gsap.fromTo("#showcaseShoe", { rotate: -4, scale: 0.92, y: 60 }, {
      rotate: 2, scale: 1, y: -30, ease: "none",
      scrollTrigger: { trigger: "#showcase", start: "top bottom", end: "bottom top", scrub: true }
    });
  }

  /* ---------- swipe showcase UI ---------- */
  function updateSwipeUI(track) {
    var ui = document.querySelector('.swipe-ui[data-for="' + track.id + '"]');
    if (!ui) return;
    var cards = track.querySelectorAll(".card");
    var total = cards.length || 1;
    var cardW = cards.length ? cards[0].offsetWidth + 20 : track.clientWidth;
    var idx = Math.min(total, Math.max(1, Math.round(track.scrollLeft / cardW) + 1));
    ui.querySelector(".swipe-count").textContent = idx + " / " + total;
    ui.querySelector(".swipe-progress span").style.width =
      Math.max(8, (idx / total) * 100) + "%";
  }
  document.querySelectorAll(".swipe-track").forEach(function (track) {
    track.addEventListener("scroll", function () { updateSwipeUI(track); }, { passive: true });
  });
  document.querySelectorAll(".swipe-ui").forEach(function (ui) {
    var track = document.getElementById(ui.dataset.for);
    ui.querySelectorAll(".swipe-arrow").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var card = track.querySelector(".card");
        var step = card ? card.offsetWidth + 20 : track.clientWidth;
        track.scrollBy({ left: step * (+btn.dataset.dir), behavior: "smooth" });
      });
    });
  });

  /* ---------- mobile nav active state ---------- */
  var navLinks = document.querySelectorAll(".mobile-nav a");
  if (navLinks.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-38% 0px -55% 0px" });
    ["top", "best", "shoes", "help"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* ---------- init ---------- */
  renderGrid(document.getElementById("bestGrid"),
    PRODUCTS.filter(function (p) { return p.best; }), "best");
  setFilter("all");
  animateReveals(document);
  drawBagCount();
})();
