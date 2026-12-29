# How this site is put together

- `menu.js` – what is sold: names, descriptions, sizes, prices, photos, web addresses and page titles. Change prices here.
- `app.js` – how the shop behaves. `app.css` – how it looks. `build/page.html` – the page itself.
- `build/build.mjs` – writes one page for Home, the menu, each group and each item, plus `sitemap.xml` and `robots.txt`.

After any change, run `node build/build.mjs` and commit everything. Don't edit the `index.html` files by hand: they are written again each time.

A new item also needs a photo in `img/`, a drawing `img/bg-<id>.svg`, and two pictures in `share/`: `<address>.jpg` (1200 × 630) and `<address>-square.jpg` (900 × 900).
