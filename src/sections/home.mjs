/* Home sections. Each export = one Shopify section file (name in the comment above it). */
import { find, inr, esc, photo, srcset, TYPES, countOf, icon, wa, returnsFact, off } from "../snippets/helpers.mjs";
import card from "../snippets/product-card.mjs";
import rail from "../snippets/rail.mjs";

/* sections/marquee.liquid */
export const marquee = ({ store }) => {
  const t = [`${store.offerPercent}% off your first order`, "Crafting since 2000", "Free delivery over ₹1,000", "Pan India shipping and exchange"].map((x) => `<span>${x}</span><i></i>`).join("");
  return `<!-- SECTION: marquee --><div class="marquee" aria-hidden="true"><div class="marquee-track" data-marquee>${t}${t}</div></div>`;
};

/* sections/trust-badges.liquid */
export const trust = ({ rel, store }) => `<!-- SECTION: trust-badges -->
<section class="wrap trust" aria-label="Why shop with us">
  <a href="${rel}delivery.html">${icon("truck")}<b>Free delivery</b><span>On orders over ${inr(store.freeDeliveryFrom)}</span></a>
  <a href="${rel}returns.html">${icon("back")}<b>Easy returns</b><span>${returnsFact()}</span></a>
  <a href="${rel}help.html#store">${icon("pin")}<b>Real store</b><span>Sector 45-C, Chandigarh</span></a>
  <a href="${rel}terms.html">${icon("lock")}<b>Safe payment</b><span>Payments are secure</span></a>
</section>`;

/* sections/collection-list.liquid */
const CAT = { sports: ["nk-flex", 0, "For running and every day"], sneakers: ["nk-dunk", 1, "Your everyday style"], boots: ["tnb-boots", 3, "Strong, for every season"], casual: ["ad-imported", 0, "Soft, all-day comfort"] };
export const categories = ({ rel }) => `<!-- SECTION: collection-list -->
<section class="sec sec-cats">
  <div class="wrap"><h2 class="big" data-stretch>What do you need?</h2><p class="sub">Tap a photo to see the shoes.</p></div>
  ${rail("cats", TYPES.map(([t, label]) => {
    const [id, c, line] = CAT[t], ph = find(id).colours[c].photos[0];
    return `<a class="cat" href="${rel}shop.html?type=${t}"><span class="cat-img"><img src="${photo(ph, 720)}" srcset="${srcset(ph)}" sizes="(max-width:640px) 90vw, 420px" width="720" height="720" alt="" loading="lazy" decoding="async" data-slide></span><span class="cat-text glass"><b>${label}</b><span>${line}</span><em>${countOf(t)} ${t === "boots" ? "boots" : "shoes"}</em></span></a>`;
  }), "Shoe types", "rail-cats")}
</section>`;

/* sections/featured-collection.liquid */
export const best = (c) => {
  const list = c.products.filter((p) => p.best);
  return `<!-- SECTION: featured-collection -->
<section class="sec" id="best">
  <div class="wrap"><h2 class="big" data-stretch>Best sellers</h2><p class="sub">See your size? Tap it to buy.</p></div>
  ${rail("bestRail", list.map((p) => card(p, { rel: c.rel, big: true })), "Best sellers", "rail-flow")}
</section>`;
};

/* sections/showcase.liquid: pinned scroll moment */
export const showcase = ({ rel, asset, store }) => {
  const p = find("lv-boots");
  return `<!-- SECTION: showcase -->
<section class="show" data-show aria-label="Your next move">
  <div class="show-pin">
    <div class="show-glow" data-glow aria-hidden="true"></div>
    <p class="show-line sl-1" data-line="1" aria-hidden="true">Step into</p>
    <p class="show-line sl-2" data-line="2" aria-hidden="true">your next</p>
    <p class="show-line sl-3" data-line="3" aria-hidden="true">move</p>
    <h2 class="vh">Step into your next move</h2>
    <img class="show-shoe" data-show-shoe src="${asset("assets/img/showcase.webp")}" width="989" height="722" alt="${esc(p.name)} in Tan Orange, side and sole" loading="lazy" decoding="async">
    <div class="show-end glass-dark" data-show-end>
      <p>First order? Use code <b>${store.offerCode}</b></p>
      <p class="show-price"><s data-price="${p.id}">${inr(p.price)}</s> <b data-off="${p.id}">${inr(off(p.price))}</b></p>
      <a class="btn btn-red" href="${rel}products/${p.id}.html?c=1">See these boots</a>
    </div>
  </div>
</section>`;
};

/* sections/image-banner.liquid x3: cards that stack over each other */
const FEAT = [["Built to perform", "Running or everyday wear.", "sports", "Shop sports", "nb-740", 0], ["Designed to stand out", "Clean design for every day.", "sneakers", "Shop sneakers", "nk-dunk", 3], ["Strong boots", "Style with strength.", "boots", "Shop boots", "tnb-boots", 1]];
export const features = ({ rel }) => `<!-- SECTION: image-banner -->
<section class="stack wrap" aria-label="Collections">
${FEAT.map(([h, t, type, cta, id, c], i) => { const ph = find(id).colours[c].photos[0]; return `<a class="stack-card" style="--n:${i}" href="${rel}shop.html?type=${type}" data-stack><img src="${photo(ph, 1080)}" srcset="${srcset(ph, [540, 720, 1080, 1600])}" sizes="(max-width:900px) 94vw, 1180px" width="1080" height="1080" alt="" loading="lazy" decoding="async"><span class="stack-text"><b>${h}</b><span>${t}</span><em class="btn btn-white">${cta}</em></span></a>`; }).join("\n")}
</section>`;

/* sections/main-collection.liquid (home version) */
export const allShoes = (c) => `<!-- SECTION: home-collection -->
<section class="sec" id="shoes">
  <div class="wrap"><h2 class="big" data-stretch>All shoes</h2>
    <div class="chips" data-home-chips role="group" aria-label="Shoe type"><button type="button" class="chip" aria-pressed="true" data-t="all">All</button>${TYPES.map(([t, l]) => `<button type="button" class="chip" aria-pressed="false" data-t="${t}">${l}</button>`).join("")}</div></div>
  ${rail("allRail", c.products.map((p) => card(p, { rel: c.rel })), "All shoes", "rail-small")}
  <div class="wrap center"><a class="btn btn-black btn-xl" href="${c.rel}shop.html">See all ${c.products.length} shoes</a></div>
</section>`;

/* sections/how-to-order.liquid */
export const steps = () => `<!-- SECTION: how-to-order -->
<section class="how"><div class="wrap">
  <h2 class="big" data-stretch>Just 3 steps</h2>
  <ol class="steps" data-steps>
    <li><b class="num">1</b><h3>Pick your shoe</h3><p>The price is written big and clear.</p></li>
    <li><b class="num">2</b><h3>Tap your size</h3><p>6, 7, 8, 9 or 10. Big buttons.</p></li>
    <li><b class="num">3</b><h3>Buy now</h3><p>Fill in your address. We deliver to your home.</p></li>
  </ol>
</div></section>`;

/* sections/reviews.liquid: shortened from the five reviews on the brandembassy.in homepage */
const REV = [["Excellent quality, true sizing, smooth delivery.", "Rahul Mehta", "Mumbai", 5], ["Found the exact pair, and it came well packed.", "Aarav Shah", "Pune", 5], ["Easy to browse and easy to order.", "Neha Kapoor", "Bengaluru", 5], ["Premium collection, on-time delivery, good fit.", "Karan Malhotra", "Delhi", 5], ["Checkout was effortless. Great packing and quality.", "Riya Sharma", "Hyderabad", 4.5]];
export const reviews = () => `<!-- SECTION: reviews -->
<section class="sec">
  <div class="wrap"><h2 class="big" data-stretch>Every step counts</h2><p class="sub">Customer reviews from brandembassy.in, shortened.</p></div>
  ${rail("revRail", REV.map(([t, n, c, s]) => `<article class="rev"><p class="stars" role="img" aria-label="${s} out of 5 stars"><i style="width:${s * 20}%">★★★★★</i><span>★★★★★</span></p><p class="rev-t">${t}</p><p class="rev-n"><b>${n}</b>, ${c}</p></article>`), "Reviews", "rail-rev")}
</section>`;

/* sections/help.liquid */
export const help = ({ store }) => `<!-- SECTION: help -->
<section class="helpband"><div class="wrap">
  <h2 class="big" data-stretch>Need help? Talk to us.</h2>
  <p>Size, price or delivery. Ask us anything.</p>
  <div class="row"><a class="btn btn-wa btn-xl" href="${wa("Hello Brand Embassy! I need help with shoes.")}" target="_blank" rel="noopener">${icon("wa")}Chat on WhatsApp</a>
  <a class="btn btn-white btn-xl" href="tel:${store.phone}">${icon("phone")}Call 98772 09272</a></div>
</div></section>`;
