# How this site is put together

- `menu.js` – what is sold: names, descriptions, sizes, prices, photos, web addresses and page titles. Change prices here.
- `app.js` – how the shop behaves. `app.css` – how it looks. `build/page.html` – the page itself.
- `build/build.mjs` – writes one page for Home, the menu, each group and each item, plus `sitemap.xml` and `robots.txt`.

After any change, run `node build/build.mjs` and commit everything. Don't edit the `index.html` files by hand: they are written again each time.

A new item also needs a photo in `img/`, a drawing `img/bg-<id>.svg`, and two pictures in `share/`: `<address>.jpg` (1200 × 630) and `<address>-square.jpg` (900 × 900).

## The map in the cart

"Search or pick on a map" uses map pictures from OpenStreetMap and place search from Photon (photon.komoot.io). Both are free, need no key and are meant for light use. Their addresses are in `MAP` at the top of `menu.js`, so they can be swapped for another service. If either is down, customers can still type their address. `map/` holds Leaflet 1.9.4, the library that draws the map; it loads only when the map is opened.
