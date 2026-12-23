/* SHOPIFY: sections/main-collection.liquid */
import { TYPES, countOf } from "../snippets/helpers.mjs";
import card from "../snippets/product-card.mjs";
export default (c) => `<!-- SECTION: main-collection -->
<section class="shop wrap" data-shop>
  <h1 class="big">Shop shoes</h1>
  <form class="filters" role="search" onsubmit="return false">
    <label class="field-search"><span class="vh">Search shoes</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M10.500 3a7.500 7.500 0 0 1 5.900 12.100l4.300 4.200-1.500 1.500-4.200-4.300A7.500 7.500 0 1 1 10.500 3zm0 2.100a5.400 5.400 0 1 0 0 10.800 5.400 5.400 0 0 0 0-10.800z"/></svg><input id="search" type="search" name="q" placeholder="Search: boots, black, running" autocomplete="off" enterkeyhint="search"></label>
    <div class="size-pick" role="group" aria-label="Your UK size"><span>Size</span>${[6, 7, 8, 9, 10].map((s) => `<button type="button" class="mini" data-size="${s}" aria-pressed="false">${s}</button>`).join("")}</div>
    <div class="chips" role="group" aria-label="Shoe type"><button type="button" class="chip" data-type="all" aria-pressed="true">All <small>${c.products.length}</small></button>${TYPES.map(([t, l]) => `<button type="button" class="chip" data-type="${t}" aria-pressed="false">${l} <small>${countOf(t)}</small></button>`).join("")}</div>
    
    <div class="filter-row"><p class="shop-count" data-shop-count role="status">${c.products.length} shoes</p><label class="sort"><span class="vh">Sort by price</span><select data-sort><option value="">Sort by price</option><option value="up">Low to high</option><option value="down">High to low</option></select></label></div>
  </form>
  <div class="grid" data-grid>
${c.products.map((p, i) => card(p, { rel: c.rel, eager: i < 4 })).join("\n")}
  </div>
  <div class="empty" data-empty hidden><h2>No shoes match that</h2><p>Try a different word or size.</p><button type="button" class="btn btn-black" data-reset>Show all shoes</button></div>
</section>`;
