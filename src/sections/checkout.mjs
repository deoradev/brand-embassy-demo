/* SHOPIFY: this page is replaced by Shopify's own checkout. Nothing to port. */
import { wa } from "../snippets/helpers.mjs";
const STATES = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
const f = (id, label, attrs, hint = "") => `<div class="field" data-field="${id}"><label for="${id}">${label}</label>${hint ? `<small id="${id}-h">${hint}</small>` : ""}<input id="${id}" name="${id}" ${attrs} aria-describedby="${id}-e"><p class="err" id="${id}-e" hidden></p></div>`;
export default (c) => `<!-- SECTION: checkout -->
<section class="wrap checkout" data-checkout>
  <h1 class="big">Checkout</h1>
  <noscript><p>Checkout needs JavaScript. You can order on WhatsApp instead.</p><a class="btn btn-wa btn-xl" href="${wa("Hello Brand Embassy! I want to order shoes.")}">Order on WhatsApp</a></noscript>
  <div class="co-grid" data-co-main hidden>
    <aside class="sum" aria-label="Order summary"><h2>Your order</h2><div data-sum></div></aside>
    <form novalidate data-form>
      <h2>Where should we deliver?</h2>
      ${f("name", "Full name", 'type="text" autocomplete="name" required maxlength="80"')}
      ${f("phone", "Mobile number", 'type="tel" inputmode="numeric" autocomplete="tel-national" required maxlength="16"', "10 digits")}
      ${f("pin", "PIN code", 'type="text" inputmode="numeric" autocomplete="postal-code" required maxlength="7"', "6 digits")}
      <div class="field" data-field="address"><label for="address">Address</label><small>House number, street, area</small><textarea id="address" name="address" rows="3" autocomplete="street-address" required maxlength="300" aria-describedby="address-e"></textarea><p class="err" id="address-e" hidden></p></div>
      ${f("city", "City or town", 'type="text" autocomplete="address-level2" required maxlength="60"')}
      <div class="field" data-field="state"><label for="state">State</label><select id="state" name="state" autocomplete="address-level1" required aria-describedby="state-e"><option value="">Choose your state</option>${STATES.map((s) => `<option>${s}</option>`).join("")}</select><p class="err" id="state-e" hidden></p></div>
      <h2>How do you want to pay?</h2>
      <div class="pays" role="radiogroup" aria-label="Payment" data-pays>
        <label class="pay"><input type="radio" name="pay" value="upi" checked><span><b>UPI</b><small>Google Pay, PhonePe, Paytm</small></span></label>
        <label class="pay"><input type="radio" name="pay" value="card"><span><b>Card</b><small>Debit or credit card</small></span></label>
        <label class="pay" data-cod><input type="radio" name="pay" value="cod"><span><b>Cash on Delivery</b><small>Pay when your shoes arrive</small></span></label>
      </div>
      <p class="form-err" data-form-err role="alert" hidden></p>
      <button type="submit" class="btn btn-red btn-xl">Continue <span data-pay-total></span></button>
      <p class="tiny">Your details stay on this phone until you send them to us on WhatsApp. We never ask for card numbers on this page.</p>
    </form>
  </div>
  <div class="ready" data-ready hidden></div>
  <div class="empty" data-co-empty hidden><h2>Your bag is empty</h2><p>Pick a shoe first.</p><a class="btn btn-red btn-xl" href="${c.rel}shop.html">Shop shoes</a></div>
</section>`;
