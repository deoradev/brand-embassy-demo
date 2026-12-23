/* SHOPIFY: each entry = one template in templates/*.json listing its sections. */
import hero from "../sections/hero.mjs";
import * as home from "../sections/home.mjs";
import shop from "../sections/shop.mjs";
import product from "../sections/product.mjs";
import bag from "../sections/bag.mjs";
import checkout from "../sections/checkout.mjs";
import help from "../sections/help-page.mjs";
import * as pol from "../sections/policies.mjs";
import { photo, inr } from "../snippets/helpers.mjs";
const D = "Shoes, sneakers and boots from Brand Embassy, Chandigarh. Big photos, clear prices, delivery across India.";
export default () => [
  { file: "index.html", name: "home", title: "Brand Embassy: shoes engineered to move", description: D, scripts: ["assets/js/motion.js"],
    body: (c) => [hero, home.marquee, home.trust, home.categories, home.best, home.showcase, home.features, home.allShoes, home.steps, home.reviews, home.help].map((s) => s(c)).join("\n") },
  { file: "shop.html", name: "shop", title: "Shop all shoes | Brand Embassy", description: D, scripts: ["assets/js/shop.js"], body: shop },
  ...globalThis.BE_PRODUCTS.map((p) => ({ file: `products/${p.id}.html`, name: "product", product: p, title: `${p.name}, ${inr(p.price)} | Brand Embassy`, description: p.about + " An inspired design, not an authentic designer product.", ogImage: photo(p.colours[0].photos[0], 1080), scripts: ["assets/js/product.js"], body: product })),
  { file: "bag.html", name: "bag", title: "Your bag | Brand Embassy", description: D, scripts: ["assets/js/checkout.js"], body: bag },
  { file: "checkout.html", name: "checkout", title: "Checkout | Brand Embassy", description: D, scripts: ["assets/js/checkout.js"], body: checkout },
  { file: "help.html", name: "help", title: "Help and contact | Brand Embassy", description: "WhatsApp, call or visit Brand Embassy. Delivery, returns, size guide.", body: help },
  { file: "delivery.html", name: "policy", title: "Delivery | Brand Embassy", description: "Delivery cost and time.", body: pol.delivery },
  { file: "returns.html", name: "policy", title: "Returns and exchange | Brand Embassy", description: "How to return or exchange.", body: pol.returns },
  { file: "privacy.html", name: "policy", title: "Privacy | Brand Embassy", description: "How your information is used.", body: pol.privacy },
  { file: "terms.html", name: "policy", title: "Terms | Brand Embassy", description: "Terms of service in simple English.", body: pol.terms }
];
