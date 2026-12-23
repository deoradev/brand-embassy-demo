/* SHOPIFY: sections/main-product.liquid + sections/related-products.liquid */
import { esc, inr, off, photo, srcset, wa, icon, returnsFact } from "../snippets/helpers.mjs";
import card from "../snippets/product-card.mjs";
import rail from "../snippets/rail.mjs";
export default (c) => {
  const p = c.product, k = p.colours[0], s = c.store;
  const related = [...c.products.filter((q) => q.id !== p.id && q.type === p.type), ...c.products.filter((q) => q.id !== p.id && q.type !== p.type)].slice(0, 6);
  return `<!-- SECTION: main-product -->
<section class="pdp" data-product="${p.id}">
  <div class="gal">
    <div class="gal-track" data-gal tabindex="0" role="group" aria-label="Photos of ${esc(p.name)}">
${k.photos.map((f, i) => `      <button type="button" class="gal-slide" data-zoom aria-label="Zoom photo ${i + 1}"><img src="${photo(f, 1080)}" srcset="${srcset(f, [540, 720, 1080, 1600])}" sizes="(max-width:900px) 100vw, 56vw" width="1080" height="1080" alt="${esc(p.name)}, ${esc(k.name)}, photo ${i + 1}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></button>`).join("\n")}
    </div>
    <span class="gal-count" data-gal-count>1 / ${k.photos.length}</span>
    <span class="gal-hint">Tap photo to zoom</span>
    <div class="gal-thumbs" data-thumbs>${k.photos.map((f, i) => `<button type="button" aria-label="Photo ${i + 1}"${i ? "" : ' aria-current="true"'}><img src="${photo(f, 160)}" width="80" height="80" alt="" loading="lazy"></button>`).join("")}</div>
  </div>
  <div class="buy">
    <p class="kind">${esc(p.kind)}</p>
    <h1>${esc(p.name)}</h1>
    <p class="price price-xl"><span data-price="${p.id}">${inr(p.price)}</span> <small>tax included</small></p>
    <p class="first"><b data-off="${p.id}">${inr(off(p.price))}</b> on your first order, code <b class="code">${s.offerCode}</b></p>

    <fieldset class="opt"><legend>Colour: <b data-colour-name>${esc(k.name)}</b></legend>
      <div class="swatches">${p.colours.map((x, i) => `<button type="button" class="swatch" data-colour="${i}" aria-pressed="${i === 0}" aria-label="${esc(x.name)}"><img src="${photo(x.photos[1] || x.photos[0], 160)}" width="80" height="80" alt=""></button>`).join("")}</div></fieldset>

    <div class="opt" data-size-box role="group" aria-labelledby="szl"><div class="opt-head"><span id="szl">Pick your size (UK)</span><a class="size-link" href="${c.rel}help.html#size" data-size-guide>${icon("ruler")}Find my size</a></div>
      <div class="sizes">${p.sizes.map((z) => `<button type="button" class="size" data-size="${z}" aria-pressed="false"${k.soldOut.includes(z) ? " disabled" : ""}>${z}</button>`).join("")}</div>
      <p class="err" data-size-err hidden>Tap your size first.</p></div>

    <div class="opt opt-qty"><span id="ql">How many pairs?</span><div class="qty" role="group" aria-labelledby="ql"><button type="button" data-q="-1" aria-label="One less">−</button><output data-qty>1</output><button type="button" data-q="1" aria-label="One more">+</button></div></div>

    <div class="buy-btns" data-main-buy>
      <button type="button" class="btn btn-red btn-xl" data-buy-now>Buy Now</button>
      <button type="button" class="btn btn-black btn-xl" data-add>Add to Bag</button>
      <a class="btn btn-line btn-xl" data-wa-order href="${wa(`Hello Brand Embassy! I want to order:\n${p.name} (${p.kind})\nPlease help me with my size and colour.`)}" target="_blank" rel="noopener">${icon("wa")}Order on WhatsApp</a>
    </div>

    <ul class="facts">
      <li>${icon("truck")}<span><b>Free delivery</b> over ${inr(s.freeDeliveryFrom)}. Usually arrives in ${s.deliveryDays}.</span></li>
      <li>${icon("back")}<span><b>Returns:</b> ${returnsFact()}. <a href="${c.rel}returns.html">How returns work</a></span></li>
      <li>${icon("lock")}<span><b>Safe payment.</b> Payments are secure.</span></li>
    </ul>
    <h2 class="about-h">About this pair</h2>
    <p class="about">${esc(p.about)}</p>
    <p class="about"><b>Care:</b> wipe with a soft, damp cloth. Air dry, away from heat.</p>
    <p class="notice">Inspired design. Not an authentic product of the original designer brand.</p>
  </div>
</section>
<section class="sec">
  <div class="wrap"><h2 class="big" data-stretch>You may also like</h2></div>
  ${rail("relRail", related.map((q) => card(q, { rel: c.rel })), "Related shoes", "rail-small")}
</section>
<div class="stick" data-stick hidden><span><b data-price="${p.id}">${inr(p.price)}</b><small data-stick-info>Pick your size</small></span><button type="button" class="btn btn-red" data-stick-buy>Buy Now</button></div>
<noscript><p class="wrap notice">Colour and size buttons need JavaScript. You can still order this shoe with the WhatsApp button.</p></noscript>`;
};
