/* SHOPIFY: sections/announcement-bar.liquid + sections/header.liquid + sections/mobile-bar.liquid */
import { logo, icon, wa } from "../snippets/helpers.mjs";
export default ({ rel, name, store }) => {
  const link = (href, label, on) => `<a href="${rel}${href}"${on ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<!-- SECTION: announcement-bar -->
<button class="announce" type="button" data-copy="${store.offerCode}"><span><b>${store.offerPercent}% OFF</b> first order. Code</span> <b class="code">${store.offerCode}</b> <span class="copy-word">Copy</span></button>
<!-- SECTION: header -->
<header class="head" data-head>
  <div class="head-row">
    <a class="logo" href="${rel}index.html" aria-label="Brand Embassy home">${logo}</a>
    <nav class="nav" aria-label="Main">
      ${link("index.html", "Home", name === "home")}
      ${link("shop.html", "Shop", name === "shop" || name === "product")}
      ${link("index.html#best", "Best Sellers")}
      ${link("help.html", "Help", name === "help")}
    </nav>
    <div class="head-btns">
      <a class="round head-wa" href="${wa("Hello Brand Embassy! I have a question about your shoes.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon("wa")}</a>
      <a class="round" href="${rel}shop.html#search" data-open-search aria-label="Search shoes">${icon("search")}</a>
      <a class="round head-bag" href="${rel}bag.html" aria-label="Your bag" data-bag-icon>${icon("bag")}<span class="count" data-bag-count hidden>0</span></a>
    </div>
  </div>
</header>
<!-- SECTION: mobile-bar (every page) -->
<nav class="bar" aria-label="Quick actions" data-bar>
  <a class="bar-wa" href="${wa("Hello Brand Embassy! I want to order shoes.")}" target="_blank" rel="noopener">${icon("wa")}WhatsApp</a>
  <a class="bar-shop" href="${rel}shop.html"${name === "shop" ? ' aria-current="page"' : ""}>${icon("shoe")}Shop</a>
  <a class="bar-bag" href="${rel}bag.html"${name === "bag" ? ' aria-current="page"' : ""} data-bag-icon>${icon("bag")}Bag<span class="count" data-bag-count hidden>0</span></a>
</nav>`;
};
