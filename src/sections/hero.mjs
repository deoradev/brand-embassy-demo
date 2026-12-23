/* SHOPIFY: sections/hero.liquid. Three "blocks", each one product + one cutout image.
   The 3D shoebox is pure CSS 3D. No 3D library, no video. */
import { find, inr, esc, logo } from "../snippets/helpers.mjs";
export const HERO = [
  { id: "ad-imported", c: 0, img: "ad-imported", w: 1000, h: 479, size: 1.18, lift: 0 },
  { id: "lv-boots", c: 1, img: "lv-boots", w: 937, h: 649, size: 0.98, lift: -0.02 },
  { id: "skechs-imported", c: 0, img: "skechs-imported", w: 853, h: 377, size: 1.18, lift: 0 }
];
export default ({ rel, asset }) => {
  const s = HERO[0], p = find(s.id);
  const data = HERO.map((h) => { const q = find(h.id); return { id: h.id, c: h.c, name: q.name, kind: q.kind, img: asset(`assets/img/${h.img}.webp`), edge: asset(`assets/img/${h.img}-edge.webp`), ar: h.w / h.h, size: h.size }; });
  const layers = Array.from({ length: 8 }, (_, i) => `<img class="edge" style="--i:${i + 1}" src="${data[0].edge}" alt="">`).join("");
  return `<!-- SECTION: hero -->
<section class="hero" data-hero aria-label="Welcome">
  <div class="orb orb-a" aria-hidden="true"></div><div class="orb orb-b" aria-hidden="true"></div><div class="orb orb-c" aria-hidden="true"></div>
  <p class="hero-ghost" aria-hidden="true" data-ghost>Brand Embassy</p>
  <h1><span class="h-a" data-ha>Engineered</span> <span class="h-b" data-hb><i>to move</i></span></h1>
  <div class="stage" data-stage>
    <div class="floor" aria-hidden="true"></div>
    <div class="rig" data-rig><div class="spin" data-spin>
      <div class="box" aria-hidden="true">
        <div class="f f-bottom"></div>
        <div class="f f-back"></div><div class="f f-left"><b>UK 6 to 10</b></div><div class="f f-right"><b>UK 6 to 10</b></div>
        <div class="tissue t1"></div><div class="tissue t2"></div><div class="tissue t3"></div>
        <div class="f f-front">${logo}</div>
        <div class="lid"><div class="l l-top">${logo}</div><div class="l l-front"></div><div class="l l-left"></div><div class="l l-right"></div></div>
      </div>
      <div class="shoe" data-shoe style="--ar:${(s.w / s.h).toFixed(3)};--size:${s.size}"><div class="shoe-float">${layers}<img class="top" src="${data[0].img}" alt="${esc(p.name)}" width="${s.w}" height="${s.h}" fetchpriority="high"></div></div>
    </div></div>
    <button type="button" class="stage-tap" data-next aria-label="Open the next box"></button>
  </div>
  <div class="hero-foot">
    <div class="hero-card glass">
      <a href="${rel}products/${p.id}.html" data-hero-link>
        <span class="hc-name" data-hero-name>${esc(p.name)}</span>
        <span class="hc-price" data-hero-price data-price="${p.id}">${inr(p.price)}</span>
      </a>
      <button type="button" class="btn btn-glass" data-next>Open next box</button>
    </div>
    <a class="btn btn-white btn-xl" href="${rel}shop.html">Shop all shoes</a>
  </div>
  <script type="application/json" data-hero-data>${JSON.stringify(data)}</script>
</section>`;
};
