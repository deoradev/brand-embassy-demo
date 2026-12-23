/* SHOPIFY: sections/main-cart.liquid (cart data comes from Shopify, not localStorage) */
import { wa } from "../snippets/helpers.mjs";
export default (c) => `<!-- SECTION: main-cart -->
<section class="wrap narrow" data-bag-page>
  <h1 class="big">Your bag</h1>
  <div data-bag-view><noscript><p>The bag needs JavaScript. You can order on WhatsApp instead.</p><a class="btn btn-wa btn-xl" href="${wa("Hello Brand Embassy! I want to order shoes.")}">Order on WhatsApp</a></noscript></div>
</section>`;
