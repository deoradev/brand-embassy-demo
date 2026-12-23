import fs from "node:fs";
export const logo = fs.readFileSync(new URL("./logo.svg", import.meta.url), "utf8");
export const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const off = (n) => Math.round(n * (1 - globalThis.BE_STORE.offerPercent / 100));
export const photo = (file, w) => `${globalThis.BE_IMG}${file}?width=${w}`;
export const srcset = (file, ws = [360, 540, 720, 1080]) => ws.map((w) => `${photo(file, w)} ${w}w`).join(", ");
export const wa = (text) => `https://wa.me/${globalThis.BE_STORE.whatsapp}?text=${encodeURIComponent(text)}`;
export const find = (id) => globalThis.BE_PRODUCTS.find((p) => p.id === id);
export const TYPES = [["sports", "Sports"], ["sneakers", "Sneakers"], ["boots", "Boots"], ["casual", "Casual"]];
export const countOf = (t) => globalThis.BE_PRODUCTS.filter((p) => p.type === t).length;

const I = {
  search: '<path d="M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.2-1.5 1.5-4.2-4.3A7.5 7.5 0 1 1 10.5 3zm0 2.1a5.4 5.4 0 1 0 0 10.8 5.4 5.4 0 0 0 0-10.8z"/>',
  bag: '<path d="M6 8V7a6 6 0 1 1 12 0v1h3l-1.2 13.1a1 1 0 0 1-1 .9H5.2a1 1 0 0 1-1-.9L3 8h3zm2 0h8V7a4 4 0 1 0-8 0v1z"/>',
  wa: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/>',
  shoe: '<path d="M2 15.5V8.2c0-.7.8-1 1.3-.6 1 .9 2.500 1.200 3.900.7l1.300-.5c.5-.2 1 0 1.300.4l2.800 3.800c.4.5.9.8 1.500 1l5.200 1.200c1.600.4 2.700 1.700 2.700 3.300v.3H3.500A1.500 1.500 0 0 1 2 16.300zM2 19h20v1.500H2z"/>',
  phone: '<path d="M6.600 10.800c1.400 2.800 3.800 5.100 6.600 6.600l2.200-2.200c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1l-2.300 2.200z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.200L19.400 7H4.600L12 12.200zM4 9v8h16V9l-8 5.600L4 9z"/>',
  pin: '<path d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 9.500A2.500 2.500 0 1 0 12 6.500a2.500 2.500 0 0 0 0 5z"/>',
  truck: '<path d="M2 5h12v3h4l4 4v5h-2.200a3 3 0 0 1-5.600 0H9.800a3 3 0 0 1-5.600 0H2V5zm12 5v5h.200a3 3 0 0 1 5.600 0h.200v-2.200L17.200 10H14zM7 17.200a1.200 1.200 0 1 0 0-2.400 1.200 1.200 0 0 0 0 2.400zm10 0a1.200 1.200 0 1 0 0-2.400 1.200 1.200 0 0 0 0 2.400z"/>',
  back: '<path d="M12 4a8 8 0 1 1-7.700 10h2.200A6 6 0 1 0 12 6H8.800l2.100 2.100-1.400 1.400L5 5l4.500-4.500 1.400 1.400L8.800 4H12z"/>',
  lock: '<path d="M7 10V7a5 5 0 0 1 10 0v3h1.500a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H7zm2 0h6V7a3 3 0 0 0-6 0v3z"/>',
  close: '<path d="M6.400 5 12 10.600 17.600 5 19 6.400 13.400 12 19 17.600 17.600 19 12 13.400 6.400 19 5 17.600 10.600 12 5 6.400z"/>',
  ruler: '<path d="M2 8h20v8H2V8zm2 2v4h16v-4h-1.500v2H17v-2h-2v2h-1.500v-2h-2v2H10v-2H8v2H6.500v-2H4z"/>'
};
export const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

// Client-facing wording stays neutral until the matching value in data/store.js is filled in.
// The internal confirm list lives in README.md only, never on the site.
export const returnsFact = () => {
  const d = globalThis.BE_STORE.returnDays;
  return d ? `<span data-fact="returns">${d} days to return</span>` : `<span data-fact="returns">Details shared on WhatsApp</span>`;
};
export const confirm = () => ""; // neutral client-facing build: no visible confirm tags
