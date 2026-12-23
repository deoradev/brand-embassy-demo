# Brand Embassy: full demo store

A complete multi-page store for brandembassy.in, built as plain HTML, CSS and JavaScript.
No libraries, no server, no monthly cost. Works on GitHub Pages or any host.

**Status: demo.** Read "Before launch" below before showing it as a finished shop.

## Put it live (GitHub Pages)
1. Delete the old files in the repo, then upload everything in this folder to the root of the `main` branch.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Wait about a minute and open the link.

## Change things
| I want to change | Edit | Rebuild? |
|---|---|---|
| A price | `data/products.js` | No. Every page updates itself |
| Phone, address, offer | `data/store.js` | Yes |
| Returns days, Cash on Delivery, payment links | `data/store.js` | Yes, rebuild so the neutral wording is replaced everywhere |
| Add or remove a shoe | `data/products.js` | Yes |
| Words or layout | `src/sections/` | Yes |
| Colours, sizes, spacing | `assets/css/theme.css` | Yes (new cache number) |

Rebuild = `node build.mjs`. Nothing to install. **Do not edit the .html files by hand**: the next rebuild overwrites them.

## Pages
`index` home, `shop`, `products/*` (14), `bag`, `checkout`, `help`, `delivery`, `returns`, `privacy`, `terms`, `404`.

## Before launch: the client must confirm
Client-facing pages use neutral wording for unconfirmed facts (no visible tags);
this list is the internal record. Ask the client on WhatsApp:
1. Cash on Delivery: available or not?
2. Returns window: 15-day trial or 30 days?
3. Payment: ready UPI/card payment link, or start with WhatsApp orders?

Full list:

1. **Returns**: home page says 15-day trial, refund policy says 30 days. `returnDays`
2. **Cash on Delivery**: not mentioned anywhere on brandembassy.in. `cashOnDelivery`
3. **Payment links**: none yet. `paymentLinks.upi` and `paymentLinks.card`
4. **Free delivery from**: home page says ₹1,000, product pages say ₹999.
5. **Tax**: product pages say "tax included", the Terms say prices do not include tax unless stated.
6. **Return courier cost**: who pays? The refund policy does not say.
7. **FIRST code and returns**: the refund policy says sale items cannot be returned. Does a FIRST order count?
8. **Store opening hours** and **order tracking**: not on the site.
9. **Reviews**: the five reviews come from the brandembassy.in home page, shortened. Confirm they are from real customers.
10. **"Handmade" and "Make in India"**: left out of this build because several shoes are named "IMPORTED". Confirm before adding back.
11. **Trademarks**: the product photos show the logos of other brands, while the Terms say the shoes are not authentic or licensed. A disclaimer does not settle that. Get legal advice before spending on ads or a payment gateway.

At launch also delete the `noindex` line in `src/layout/theme.mjs` and rebuild. It keeps this demo out of Google.

## How an order works here
There is no server, so nothing is ever marked "placed" or "paid" by the site.
Checkout checks the form, then the customer sends the full order to the store on WhatsApp, then pays by the link (once added) or on delivery.
Card details are never typed on this site. The address stays on the customer's phone until they press send.
The FIRST code is not checked against past orders. Staff check it on WhatsApp.

## Shopify port map
| Here | Shopify |
|---|---|
| `src/layout/theme.mjs` | `layout/theme.liquid` |
| `src/sections/header.mjs` | `sections/announcement-bar.liquid`, `header.liquid`, `mobile-bar.liquid` |
| `src/sections/hero.mjs` | `sections/hero.liquid` (3 blocks: product + cutout image) |
| `src/sections/home.mjs` | One file per export: `marquee`, `trust-badges`, `collection-list`, `featured-collection`, `showcase`, `image-banner`, `main-collection`, `how-to-order`, `reviews`, `help` |
| `src/sections/shop.mjs` | `sections/main-collection.liquid` |
| `src/sections/product.mjs` | `sections/main-product.liquid`, `related-products.liquid` |
| `src/sections/bag.mjs` | `sections/main-cart.liquid` |
| `src/sections/checkout.mjs`, `assets/js/checkout.js` (checkout half) | Delete. Shopify's own checkout replaces it |
| `src/sections/help-page.mjs` | `templates/page.help.json` + `faq`, `size-finder` sections |
| `src/sections/policies.mjs` | Settings > Policies |
| `src/snippets/product-card.mjs`, `rail.mjs` | `snippets/product-card.liquid`, `rail.liquid` |
| `src/pages/index.mjs` | `templates/*.json` |
| `data/products.js` | Delete. Loop `collection.products`; colour + size = variant |
| `data/store.js` | `config/settings_schema.json` |
| `assets/css/theme.css`, `assets/js/*`, `assets/fonts`, `assets/img` | `assets/` |
| Bag in `app.js` | `/cart/add.js`, `/cart/change.js` |

## Which files are needed, and why
- **Live site**: the `.html` files, `products/`, `assets/`, `data/`.
- **Kept for rebuilding**: `src/` and `build.mjs`. Visitors never download them, so they do not slow the site.
- **Removed from the old demo**: `assets/css/main.css`, `assets/js/main.js`, the two GSAP scripts and Google Fonts. The new code replaces them.

Cache-busting: every CSS, JS, data, font and image file in `assets/` is linked with a code made from its content (`?v=ab12cd34`), so visitors always get the newest file.

Product photos load from the store's own Shopify image server. If the client deletes a photo there, it disappears here.
Facts were read from brandembassy.in on 23 Dec 2026.
