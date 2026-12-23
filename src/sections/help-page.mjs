/* SHOPIFY: templates/page.help.json + sections/size-finder.liquid + sections/faq.liquid */
import { icon, wa, inr, confirm, returnsFact } from "../snippets/helpers.mjs";
export const SIZE_ROWS = [[6, 39, 24.6], [7, 40, 25.5], [8, 40.5, 26.3], [9, 43, 27.1], [10, 44, 28]];
export const finder = () => `<div class="finder" data-finder>
  <label for="cm">Foot length: <output data-cm>25.5 cm</output></label>
  <input id="cm" type="range" min="23" max="28.5" step="0.1" value="25.5">
  <p class="finder-out" data-finder-out aria-live="polite">Your size is <b>UK 7</b></p>
</div>
<ol class="measure"><li>Stand on a sheet of paper.</li><li>Mark your heel and your longest toe.</li><li>Measure between the two marks in cm.</li></ol>
<table class="tbl"><caption class="vh">Size guide</caption><thead><tr><th scope="col">UK</th><th scope="col">Euro</th><th scope="col">Foot length</th></tr></thead><tbody>${SIZE_ROWS.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]} cm</td></tr>`).join("")}</tbody></table>
<p class="tiny">From the men's size guide on brandembassy.in.</p>`;
export default (c) => {
  const s = c.store;
  const faq = [
    ["How long does delivery take?", `Orders usually arrive in ${s.deliveryDays}. This is an estimate, not a promise.`],
    ["How much is delivery?", `Delivery is free on orders over ${inr(s.freeDeliveryFrom)}. Every shoe in the shop costs more than that.`],
    ["Do you deliver to my city?", "Yes. We ship across India."],
    ["Can I return my shoes?", `Yes, if they are unworn, with tags and in the original box. ${returnsFact()}. <a href="returns.html">Read how returns work</a>.`],
    ["My size is wrong. Can I exchange?", "Yes. Return the first pair. Once we accept the return, place a new order for the right size. Message us first on WhatsApp."],
    ["Can I pay cash on delivery?", `<span data-fact="cod">Ask us on WhatsApp before you order and we will confirm the payment options for your order.</span>`],
    ["How do I use the 25% off code?", `Use code <b>${s.offerCode}</b> in your bag. It works on your first order.`],
    ["Are these original branded shoes?", "No. Our shoes are inspired by or recreated from popular designs. They are not authentic products of the original designer brands."]
  ];
  return `<!-- SECTION: help-page -->
<section class="wrap narrow">
  <h1 class="big">How can we help?</h1>
  <div class="contact" id="store">
    <a class="ct ct-wa" href="${wa("Hello Brand Embassy! I need help.")}" target="_blank" rel="noopener">${icon("wa")}<b>Chat on WhatsApp</b><span>${s.phoneDisplay}</span></a>
    <a class="ct" href="tel:${s.phone}">${icon("phone")}<b>Call us</b><span>${s.phoneDisplay}</span></a>
    <a class="ct" href="mailto:${s.email}">${icon("mail")}<b>Email</b><span>${s.email}</span></a>
    <a class="ct" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent("Brand Embassy, " + s.address)}" target="_blank" rel="noopener">${icon("pin")}<b>Visit the store</b><span>${s.address}</span></a>
  </div>
  <h2 class="mid">Common questions</h2>
  <div class="faq">${faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
  <h2 class="mid" id="size">Find my size</h2>
  ${finder()}
</section>`;
};
