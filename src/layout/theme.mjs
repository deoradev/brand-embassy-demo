/* SHOPIFY: layout/theme.liquid */
import header from "../sections/header.mjs";
import footer from "../sections/footer.mjs";
import { logo, esc } from "../snippets/helpers.mjs";
const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23e30613'/%3E%3Cpath d='M12 26h40v26H12z' fill='%23000'/%3E%3Cpath d='M9 16h46v10H9z' fill='%23fff'/%3E%3C/svg%3E";
export default (c) => `<!doctype html>
<html lang="en" class="page-${c.name}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<!-- DEMO ONLY: keeps this demo out of Google so it never competes with brandembassy.in. Delete this line at launch. -->
<meta name="robots" content="noindex">
<meta name="theme-color" content="${c.name === "home" ? "#e30613" : "#ffffff"}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.description)}">
${c.ogImage ? `<meta property="og:image" content="${c.ogImage}">` : ""}
<link rel="icon" href="${ICON}">
<link rel="preconnect" href="https://cdn.shopify.com">
<style>@font-face{font-family:Archivo;src:url("${c.asset("assets/fonts/archivo.woff2")}") format("woff2");font-weight:100 900;font-stretch:62% 125%;font-display:swap}</style>
<link rel="stylesheet" href="${c.asset("assets/css/theme.css")}">
<script>
/* Safety switch: animations only hide things while scripts are alive. If they fail, everything shows. */
(function(d){d.classList.add("js");setTimeout(function(){if(!window.BE_READY)d.classList.remove("js")},2500);
/* keep header and bottom bar still while pages change */
["pageswap","pagereveal"].forEach(function(n){addEventListener(n,function(e){if(e.viewTransition){d.classList.add("vt");e.viewTransition.finished.then(function(){d.classList.remove("vt")},function(){})}})});
try{if(sessionStorage.beSeen)d.classList.add("seen");sessionStorage.beSeen=1}catch(e){}})(document.documentElement);
</script>
</head>
<body data-rel="${c.rel}">
<a class="skip" href="#main">Skip to content</a>
${c.name === "home" ? `<div class="loader" aria-hidden="true"><div class="loader-logo">${logo}</div></div>` : ""}
${header(c)}
<main id="main">
${c.body(c)}
</main>
${footer(c)}
<script src="${c.asset("data/products.js")}" defer></script>
<script src="${c.asset("data/store.js")}" defer></script>
<script src="${c.asset("assets/js/app.js")}" defer></script>
${(c.scripts || []).map((s) => `<script src="${c.asset(s)}" defer></script>`).join("\n")}
</body>
</html>
`;
