/* Brand Embassy: store settings. Contact details, offer, and everything the client must confirm.
   A value of null means "not confirmed yet": the site uses neutral wording there
   (details shared on WhatsApp). The internal confirm list is in README.md only.

   SHOPIFY PORT: these become Theme settings (config/settings_schema.json). */
(function (root) {
  root.BE_STORE = {
    name: "Brand Embassy",
    phoneDisplay: "+91 98772 09272",
    phone: "+919877209272",
    whatsapp: "919877209272",
    email: "embassybrand13@gmail.com",
    address: "SCF No. 552, Sector 45-C, Chandigarh 160047",
    addressFull: "Jassi 22, SCF No. 552, Gali No. 9, End Point, Keshoram Complex, Sector 45-C, Chandigarh 160047",
    instagram: "https://www.instagram.com/brandembassyshoes",
    facebook: "https://www.facebook.com/brandembassyshoes",
    offerCode: "FIRST",
    offerPercent: 25,
    freeDeliveryFrom: 1000,
    deliveryDays: "5 to 7 business days",

    /* ---------- CLIENT MUST CONFIRM ---------- */

    // The homepage says "15-day trial". The refund policy says "30 days". Put the right number here, e.g. 30.
    returnDays: null,

    // Cash on Delivery is not mentioned anywhere on brandembassy.in. true = offer it, false = hide it.
    cashOnDelivery: null,

    // >>> REAL PAYMENT LINKS GO HERE <<<
    // Example: "https://rzp.io/l/your-link" from Razorpay, PhonePe, Cashfree or PayU.
    paymentLinks: {
      upi: null,
      card: null
    }
  };
})(typeof window !== "undefined" ? window : globalThis);
