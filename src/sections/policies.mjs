/* SHOPIFY: Settings > Policies. Paste the store's own official text there; these pages are then not needed.
   Every statement below comes from brandembassy.in (read 23 Dec 2026); unconfirmed points use neutral wording (see README confirm list). */
import { inr, confirm, returnsFact, wa } from "../snippets/helpers.mjs";
const page = (c, h, official, html) => `<!-- SECTION: policy -->
<section class="wrap narrow policy"><h1 class="big">${h}</h1>
${official ? `<p class="official">This is a short, simple version. The full official text is on <a href="${official}" target="_blank" rel="noopener">brandembassy.in</a>, and that text applies.</p>` : `<p class="official">brandembassy.in has no separate delivery policy page. These points come from its home and product pages.</p>`}
${html}
<nav class="pol-nav" aria-label="Policies"><a href="delivery.html">Delivery</a><a href="returns.html">Returns</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></nav></section>`;
export const delivery = (c) => page(c, "Delivery", null, `
<h2>Cost</h2><p>Free on orders over ${inr(c.store.freeDeliveryFrom)}. Every shoe in the shop costs more than that, so delivery is free on every pair.</p>
<h2>Time</h2><p>Orders usually arrive in ${c.store.deliveryDays}. Delivery times are estimates. Couriers can sometimes be late.</p>
<h2>Where</h2><p>We ship across India.</p>
<h2>Tracking</h2><p>Message us on WhatsApp for tracking help with your order.</p>
<h2>Payment options</h2><p data-fact="cod">Ask us on WhatsApp before you order and we will confirm the payment options for your order.</p>`);
export const returns = (c) => page(c, "Returns and exchange", "https://brandembassy.in/policies/refund-policy", `
<h2>How many days?</h2><p>${returnsFact()}</p>
${c.store.returnDays ? "" : `<p>Message us on WhatsApp and we will confirm the return window for your order.</p>`}
<h2>What we accept</h2><ul><li>Unworn and unused</li><li>With tags, in the original box</li><li>With your receipt or proof of purchase</li></ul>
<h2>How to return</h2><ol><li>Email <a href="mailto:${c.store.email}">${c.store.email}</a> before you send anything back. Returns sent without asking first are not accepted.</li><li>If we accept, we send you a return label and instructions.</li><li>Send the shoes to: ${c.store.addressFull}.</li></ol>
<p>Message us before sending anything back and we will guide you through the return.</p>
<h2>Exchange for another size</h2><p>Return the first pair. Once the return is accepted, place a new order for the size you want.</p>
<h2>Damaged or wrong item</h2><p>Check your shoes when they arrive. If something is wrong, contact us straight away so we can fix it.</p>
<h2>Refunds</h2><p>We check the return and tell you if it is approved. The money goes back the way you paid, within 10 business days. Your bank may take longer. If it has been more than 15 business days since approval, contact us.</p>
<h2>What cannot be returned</h2><p>Sale items and gift cards.</p>
<a class="btn btn-wa btn-xl" href="${wa("Hello Brand Embassy! I want to return or exchange my shoes.")}" target="_blank" rel="noopener">Ask about a return</a>`);
export const privacy = (c) => page(c, "Privacy", "https://brandembassy.in/policies/privacy-policy", `
<h2>On this demo site</h2><p>Your bag is saved only on your own phone. The address you type at checkout goes nowhere until you choose to send it to us on WhatsApp.</p>
<h2>What the store collects</h2><p>Your name, address, phone, email, payment details, order history, messages, and basic information about your device and how you use the site.</p>
<h2>Why</h2><ul><li>To take payment, deliver orders and handle returns</li><li>To answer your questions</li><li>To send offers and show ads</li><li>To stop fraud and follow the law</li></ul>
<h2>Who sees it</h2><p>Shopify, which runs the store, plus the companies that help with payment, delivery, support and marketing. It can also be shared when the law requires it.</p>
<h2>Your choices</h2><p>Depending on where you live, you can ask to see, correct or delete your information. You can stop marketing emails at any time.</p>
<h2>Children</h2><p>The store is not meant for children and does not knowingly collect their information.</p>
<h2>Contact</h2><p><a href="mailto:${c.store.email}">${c.store.email}</a><br>${c.store.addressFull}</p>`);
export const terms = (c) => page(c, "Terms", "https://brandembassy.in/policies/terms-of-service", `
<h2>About our products</h2><p><b>Our shoes are inspired by or recreated from popular designs. They are not authentic, not officially licensed and not made by the original designer brands.</b> Colours can look a little different on your screen.</p>
<h2>Orders</h2><p>An order is accepted only after it is confirmed and paid. The store can decline an order. Once accepted, it may not be possible to cancel. Shoes are for personal use, not for resale.</p>
<h2>Prices</h2><p>Prices and offers can change. You pay the price shown when you order.</p>
<h2>Delivery</h2><p>Delivery times are estimates. See <a href="delivery.html">Delivery</a>.</p>
<h2>Returns</h2><p>See <a href="returns.html">Returns and exchange</a>.</p>
<h2>Mistakes</h2><p>If a price or detail on the site is wrong, the store can correct it, and may change or cancel an order because of it.</p>
<h2>Law</h2><p>The courts where Brand Embassy has its head office apply.</p>
<h2>Questions</h2><p><a href="mailto:${c.store.email}">${c.store.email}</a></p>`);
