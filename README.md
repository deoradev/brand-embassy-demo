# Brand Embassy — Demo Concept Site

Concept redesign of brandembassy.in, built to impress the client first on GitHub Pages,
then port to Shopify without rebuilding the design.

## Design rules (client brief)
- Same products, same familiar section order as the current site.
- Clean + minimal + easy to read: audience includes low-literacy shoppers.
- Big photo, big price (₹1,999, no decimals), one big red **Buy Now** button.
- Size must be chosen (big 6–10 buttons, nothing pre-selected — no wrong-size orders).
- Plain, simple English labels only (Devanshu, 23 Dec: English-only site, no Hinglish). No hidden menu on phone; sticky bottom bar
  (WhatsApp / Shoes Dekho / Bag).
- Crazy-but-controlled motion: parallax hero, ghost typography, marquee, scroll reveals.
  `prefers-reduced-motion` respected.

## Shopify port map
| This demo | Shopify |
|---|---|
| `index.html` sections (marked with `<!-- SECTION: ... -->`) | `sections/*.liquid` with the same names |
| `data/products.js` | Delete — loop `collection.products`; fields map 1:1 (title/price/featured_image/url/variants) |
| `assets/css/main.css` | `assets/theme.css.liquid` |
| `assets/js/main.js` bag | Shopify cart via `/cart/add.js`; WhatsApp order flow stays unchanged |
| Buy sheet "Website Par Buy Karo" | Becomes the native product form / checkout |

## Facts used (from brandembassy.in, 22 Dec 2026)
- 14 products, ₹1,999–₹2,599; first-order 25% OFF code `FIRST`
- Free/express delivery from ₹1,000; 15-day trial claim; Pan India shipping & exchange
- Crafting since 2000, handmade, Make in India
- Store: SCF 552, Sector 45-C, Chandigarh 160047 • +91 98772 09272 • embassybrand13@gmail.com
- Terms state products are inspired/recreated, not authentic designer goods — disclaimer kept in footer.

## Open items to confirm with client
1. Returns: homepage says 15-day trial, refund policy says 30 days — pick one.
2. COD available or not? (Not stated anywhere on the current site — if yes, add it big near Buy.)
3. Hero/feature photography: demo reuses current product photos; a short hero film would lift it further.
