/* SHOPIFY: sections/footer.liquid */
import { logo, wa } from "../snippets/helpers.mjs";
export default ({ rel, store }) => `<!-- SECTION: footer -->
<footer class="foot">
  <div class="wrap foot-grid">
    <div><a class="logo" href="${rel}index.html" aria-label="Brand Embassy home">${logo}</a>
      <p>${store.address}</p></div>
    <nav aria-label="Shop"><h2>Shop</h2>
      <a href="${rel}shop.html">All shoes</a>
      <a href="${rel}shop.html?type=sports">Sports</a>
      <a href="${rel}shop.html?type=sneakers">Sneakers</a>
      <a href="${rel}shop.html?type=boots">Boots</a>
      <a href="${rel}shop.html?type=casual">Casual</a></nav>
    <nav aria-label="Help"><h2>Help</h2>
      <a href="${rel}help.html">Help and contact</a>
      <a href="${rel}delivery.html">Delivery</a>
      <a href="${rel}returns.html">Returns and exchange</a>
      <a href="${rel}privacy.html">Privacy</a>
      <a href="${rel}terms.html">Terms</a></nav>
    <nav aria-label="Talk to us"><h2>Talk to us</h2>
      <a href="${wa("Hello Brand Embassy! I have a question.")}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="tel:${store.phone}">${store.phoneDisplay}</a>
      <a href="mailto:${store.email}">${store.email}</a>
      <a href="${store.instagram}" target="_blank" rel="noopener">Instagram</a>
      <a href="${store.facebook}" target="_blank" rel="noopener">Facebook</a></nav>
  </div>
  <!-- DO NOT REMOVE: product disclaimer, taken from the store's own Terms of Service -->
  <div class="wrap foot-note">
    <p><b>Please note:</b> Brand Embassy products are inspired by or recreated from popular designs. They are not authentic, licensed or made by the original designer brands.</p>
    <p>© 2026 Brand Embassy, Chandigarh. Demo concept site.</p>
  </div>
</footer>`;
