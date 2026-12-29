# How this site is put together

- `menu.js` – what is sold: names, descriptions, sizes, prices, photos, web addresses and page titles. Change prices here.
- `app.js` – how the shop behaves. `app.css` – how it looks. `build/page.html` – the page itself.
- `build/build.mjs` – writes one page for Home, the menu, each group and each item, plus `sitemap.xml` and `robots.txt`.

After any change, run `node build/build.mjs` and commit everything. Don't edit the `index.html` files by hand: they are written again each time.

A new item also needs a photo in `img/`, a drawing `img/bg-<id>.svg`, and two pictures in `share/`: `<address>.jpg` (1200 × 630) and `<address>-square.jpg` (900 × 900).

## The map in the cart

"Search or pick on a map" uses Google Maps when `map/google-key.txt` on the live site holds a Google Maps key (one line, nothing else). Without a key, or if Google refuses it, the map comes from OpenStreetMap and the search from Photon (photon.komoot.io), which are free, need no key and are meant for light use. If neither works, customers can still type their address.

The key file is kept only in the GitHub repository. Never copy an empty one over it.

For Google: a Cloud project with billing, with Maps JavaScript API, Places API (New) and Geocoding API turned on. A map key is visible to anyone who opens the site, so restrict it to the website `https://kremilio.in/*` and to those three services, and set daily limits.

`map/` also holds Leaflet 1.9.4, the library that draws the free map. It loads only when that map is opened.
