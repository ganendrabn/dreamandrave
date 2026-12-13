# Dream & Rave · Shopify theme (Online Store 2.0)

Custom theme for dreamandrave.com. This branch (`shopify-theme`) is the theme root, ready for
Shopify's GitHub integration: Online Store → Themes → Add theme → Connect from GitHub → `ganendrabn/dreamandrave`, branch `shopify-theme`.
It installs **unpublished**. Preview and customize it before publishing.

## What's in it
- Home sections: `dr-hero` (red-duotone video triptych + giant headline), `dr-ticker`, `dr-manifesto`, `dr-split` (Clothes / Accessories), `dr-product-grid` (New arrival), `dr-scene` (staggered editorial grid), `dr-statement`.
- `main-collection` with category tabs (pick a menu in the section settings), `main-product` with accordions, variant select and AJAX add-to-cart, cart drawer on Shopify's AJAX cart.
- Fonts (Crimson Pro, Barlow Condensed) self-hosted in `assets/` (no Google Fonts call, GDPR-friendly).

## Setup after connecting
1. Menus: `main-menu` (Home, Gear, Scene → `/#scene`, About → `/#manifesto`), `footer` (Contact, Shipping, Returns, FAQ), and a tabs menu for the collection page (All, Bags, Accessories, Clothes).
2. Collections: create `bags`, `accessories`, `clothes`, then pick them in the Split and Collection sections.
3. Product metafields (Settings → Custom data → Products), all optional:
   - `custom.tagline` (single line text): the one-line feeling under the title.
   - `custom.specs` (multi-line text): one `Label / value` per line, e.g. `Capacity / ± 1.3 L`.
   - `custom.care` (multi-line text): feeds the Care accordion.
   - `custom.drop_label` (single line text): card tag, e.g. `DROP 001`. Tags containing `DROP` or `SECTOR` also work.
4. Product with a `Size` option gets the size guide accordion and the "Size / Add" button.

The Cloudflare prototype on `main` is the design reference only.
