/* SHOPIFY: snippets/product-card.liquid   {% render 'product-card', product: product, big: true %} */
import { esc, inr, photo, srcset } from "./helpers.mjs";
export default (p, { rel = "", big = false, eager = false } = {}) => {
  const c = p.colours[0], link = `${rel}products/${p.id}.html`;
  const open = p.sizes.filter((s) => p.colours.some((k) => !k.soldOut.includes(s)));
  return `<article class="card${big ? " card-big" : ""}" data-id="${p.id}" data-type="${p.type}" data-sizes="${open.join(",")}">
  <a class="card-photo" href="${link}" tabindex="-1" aria-hidden="true"><img src="${photo(c.photos[0], 540)}" srcset="${srcset(c.photos[0], big ? [360, 540, 720, 900] : [240, 360, 540, 720])}" sizes="${big ? "(max-width:640px) 80vw, 380px" : "(max-width:640px) 46vw, 300px"}" width="720" height="720" alt="" ${eager ? "" : 'loading="lazy"'} decoding="async">${p.best ? '<span class="flag">Best seller</span>' : ""}</a>
  <div class="card-body">
    <h3><a href="${link}">${esc(p.name)}</a></h3>
    <p class="kind">${esc(p.kind)}, ${p.colours.length} colours</p>
    <p class="price" data-price="${p.id}">${inr(p.price)}</p>
    ${big ? `<div class="card-sizes" role="group" aria-label="Pick your UK size">${p.sizes.map((s) => `<button type="button" class="size" data-quick="${s}" aria-label="Buy ${esc(p.name)} in size ${s}">${s}</button>`).join("")}</div>` : ""}
    <a class="btn btn-red" href="${link}" data-buy>Buy Now</a>
  </div>
</article>`;
};
