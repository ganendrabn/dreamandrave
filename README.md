# Dream & Rave website

Static front-end (HTML/CSS/JS, no framework) served by Cloudflare Workers static assets.
Checkout runs through the existing Shopify store via cart permalinks, so payments, VAT and orders stay in Shopify.

- `public/index.html` home · `public/shop.html` gear grid (`?c=bags|accessories|clothes`) · `public/product.html?p=<handle>` product page
- `public/assets/products.js` catalog (Shopify variant ids). Anything marked `[TBD]` needs client input.
- `public/assets/style.css` brand tokens as CSS variables.

Local: `npx wrangler dev` · Deploy: `npx wrangler deploy`
