/* SHOPIFY: snippets/rail.liquid. Swipe row with snap, next-card peek, progress bar and count. */
export default (id, items, label, cls = "") => `<div class="rail-wrap ${cls}">
  <div class="rail" id="${id}" data-rail tabindex="0" role="group" aria-label="${label}">
${items.join("\n")}
  </div>
  <div class="rail-ui" data-rail-ui="${id}">
    <div class="rail-bar"><i></i></div><span class="rail-count" aria-live="off">1 / ${items.length}</span>
    <button type="button" class="round" data-dir="-1" aria-label="Previous"><svg class="i" viewBox="0 0 24 24"><path d="M15.500 4 17 5.500 10.500 12l6.500 6.500-1.500 1.500-8-8z"/></svg></button>
    <button type="button" class="round" data-dir="1" aria-label="Next"><svg class="i" viewBox="0 0 24 24"><path d="M8.500 4 7 5.500l6.500 6.500L7 18.500 8.500 20l8-8z"/></svg></button>
  </div>
</div>`;
