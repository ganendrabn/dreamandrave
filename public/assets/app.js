/* Dream & Rave front-end. No framework. Cart lives in localStorage and checks out
   through a Shopify cart permalink (dreamandrave.com/cart/<variant>:<qty>,...). */
(() => {
  const D = window.DR;
  const $ = (s, r = document) => r.querySelector(s);
  const eur = n => n == null ? 'Soon' : '€' + n.toFixed(2).replace('.', ',');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (src, w) => src.startsWith('/') ? src : D.img(src, w);
  window.dataLayer = window.dataLayer || [];
  const setMeta = (title, desc, path, image) => {
    document.title = title;
    const m = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); };
    m('meta[name="description"]', 'content', desc); m('meta[property="og:title"]', 'content', title); m('meta[name="twitter:title"]', 'content', title);
    m('meta[property="og:description"]', 'content', desc); m('meta[name="twitter:description"]', 'content', desc);
    const url = location.origin + path; m('link[rel="canonical"]', 'href', url); m('meta[property="og:url"]', 'content', url);
    if (image) { m('meta[property="og:image"]', 'content', image); m('meta[name="twitter:image"]', 'content', image); }
  };
  const ld = obj => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(obj); document.head.appendChild(s); };
  const track = (event, data = {}) => window.dataLayer.push({ event, ...data });

  /* ---------- header / footer / drawer ---------- */
  const page = document.body.dataset.page;
  const header = `
  <a class="skip" href="#main">Skip to content</a>
  <header class="site-header${page === 'home' ? '' : ' solid'}" id="hdr">
    <a class="logo" href="/" aria-label="Dream &amp; Rave, home"><img src="/assets/media/logo.svg" alt="D&amp;R" width="58" height="36"></a>
    <nav class="nav" aria-label="Main">
      <a href="/"${page === 'home' ? ' aria-current="page"' : ''}>Home</a>
      <a href="/shop"${page === 'shop' || page === 'product' ? ' aria-current="page"' : ''}>Gear</a>
      <a class="hide-sm" href="/#scene">Scene</a>
      <a class="hide-sm" href="/#manifesto">About</a>
    </nav>
    <button type="button" class="bag-pill" data-cart-open aria-haspopup="dialog">Bag (<span class="cart-count">0</span>)</button>
  </header>`;
  const footer = `
  <section class="foot-photo" aria-label="Freedom in Motion">
    <img src="/assets/media/scene-stage.webp" alt="Packed room facing a stage under the lights" loading="lazy">
    <span class="label">52.3676° N · 4.9041° E</span>
    <p class="h-xl">Same floor.<br>New night.</p>
  </section>
  <footer class="site-footer">
    <div class="foot-grid">
      <div class="news">
        <h3>Get the drop</h3>
        <p>One email when something new lands. Nothing else.</p>
        <form method="post" action="${D.shop}/contact#contact_form" accept-charset="UTF-8" data-news>
          <input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓">
          <input type="hidden" name="contact[tags]" value="newsletter">
          <label class="sr-only" for="news-email">Email address</label>
          <input id="news-email" type="email" name="contact[email]" placeholder="Email address" required autocomplete="email">
          <button type="submit" aria-label="Sign up">→</button>
        </form>
      </div>
      <div><h3>Gear</h3><ul>
        <li><a href="/shop">All</a></li><li><a href="/shop?c=bags">Bags</a></li>
        <li><a href="/shop?c=accessories">Accessories</a></li><li><a href="/shop?c=clothes">Clothes</a></li></ul></div>
      <div><h3>Help</h3><ul>
        <li><a href="${D.shop}/pages/contact">Contact</a></li>
        <li><a href="${D.shop}/policies/shipping-policy">Shipping</a></li>
        <li><a href="${D.shop}/policies/refund-policy">Returns</a></li>
        <li><a href="${D.shop}/pages/avada-faqs">FAQ</a></li></ul></div>
      <div><h3>D&amp;R</h3><ul>
        <li><a href="/#manifesto">About</a></li><li><a href="/#scene">Scene</a></li>
        <li><a href="https://www.instagram.com/dreamandraveofficial/" rel="noopener">Instagram</a></li>
        <li><a href="https://www.tiktok.com/@dreamandraveofficial" rel="noopener">TikTok</a></li></ul></div>
    </div>
    <div class="foot-bottom">
      <nav aria-label="Legal">
        <a href="${D.shop}/policies/terms-of-service">Terms</a><a href="${D.shop}/policies/privacy-policy">Privacy</a>
        <a href="${D.shop}/policies/refund-policy">Refunds</a><a href="${D.shop}/policies/legal-notice">Legal notice</a>
      </nav>
      <span class="label">© ${new Date().getFullYear()} Dream &amp; Rave · Netherlands</span>
    </div>
    <p class="legal-id">Prices include VAT. KvK 91932130 · VAT NL865821392B01 · info@dreamandrave.com</p>
  </footer>
  <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="Your bag" hidden>
    <div class="drawer__bg" data-cart-close></div>
    <div class="drawer__panel">
      <div class="drawer__head"><span class="label" style="color:var(--white)">Your bag</span><button data-cart-close aria-label="Close">✕</button></div>
      <div class="drawer__items" id="cart-items"></div>
      <div class="drawer__foot">
        <div class="row"><span class="label">Subtotal · VAT incl.</span><span id="cart-total" class="pdp__price">€0,00</span></div>
        <a class="btn" id="checkout" href="#">Checkout</a>
        <span class="label" style="font-size:12px">Shipping calculated at checkout</span>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  const hdr = $('#hdr');
  if (page === 'home') {
    const onScroll = () => hdr.classList.toggle('is-solid', scrollY > innerHeight * 0.6);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- cart ---------- */
  const KEY = 'dr-cart';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const write = c => { localStorage.setItem(KEY, JSON.stringify(c)); renderCart(); };
  const findVariant = id => { for (const p of D.products) { const v = p.variants.find(v => v.id === id); if (v) return { p, v }; } };
  function renderCart() {
    const c = read();
    document.querySelectorAll('.cart-count').forEach(n => n.textContent = c.reduce((a, l) => a + l.q, 0));
    const box = $('#cart-items'); let total = 0;
    box.innerHTML = c.length ? c.map(l => {
      const f = findVariant(l.id); if (!f) return '';
      total += f.v.price * l.q;
      return `<div class="line"><img src="${img(f.p.images[0], 200)}" alt="">
        <div><div class="line__name">${esc(f.p.name)}</div><div class="label">${f.v.title === 'Default' ? '' : esc(f.v.title)}</div>
        <div class="qty"><button data-q="${l.id}" data-d="-1" aria-label="One less">−</button><span>${l.q}</span><button data-q="${l.id}" data-d="1" aria-label="One more">+</button></div></div>
        <span>${eur(f.v.price * l.q)}</span></div>`;
    }).join('') : '<p class="label" style="padding:24px 0">Empty. For now.</p>';
    $('#cart-total').textContent = eur(total);
    const co = $('#checkout');
    co.href = c.length ? `${D.shop}/cart/${c.map(l => l.id + ':' + l.q).join(',')}` : '#';
    co.toggleAttribute('aria-disabled', !c.length);
  }
  const drawer = $('#drawer');
  const openCart = () => { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('open')); $('[data-cart-close]', drawer.querySelector('.drawer__panel'))?.focus(); };
  const closeCart = () => { drawer.classList.remove('open'); setTimeout(() => drawer.hidden = true, 350); };
  document.addEventListener('click', e => {
    if (e.target.closest('[data-cart-open]')) openCart();
    if (e.target.closest('[data-cart-close]')) closeCart();
    const q = e.target.closest('[data-q]');
    if (q) { const id = +q.dataset.q, d = +q.dataset.d; write(read().map(l => l.id === id ? { ...l, q: l.q + d } : l).filter(l => l.q > 0)); }
    if (e.target.closest('#checkout') && read().length) track('begin_checkout');
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) closeCart(); });
  window.DRcart = { add(id, q = 1) { const c = read(); const l = c.find(l => l.id === id); l ? l.q += q : c.push({ id, q }); write(c); track('add_to_cart', { id }); openCart(); } };
  renderCart();

  /* ---------- product cards ---------- */
  const card = p => `
    <a class="card rv" href="/product?p=${p.handle}">
      <div class="card__img">
        ${p.isNew ? '<span class="card__tag">New</span>' : ''}
        <img src="${img(p.images[0], 700)}" alt="${esc(p.name)}" loading="lazy">
        ${p.images[1] ? `<img src="${img(p.images[1], 700)}" alt="" loading="lazy" aria-hidden="true">` : ''}
      </div>
      <div class="card__meta"><span class="card__name">${esc(p.name)}</span><span class="card__price">${p.price == null ? 'Soon' : eur(p.price)}</span></div>
    </a>`;
  document.querySelectorAll('[data-grid]').forEach(g => {
    const want = g.dataset.grid.split(',');
    g.innerHTML = want.map(h => D.products.find(p => p.handle === h)).filter(Boolean).map(card).join('');
  });

  /* ---------- shop page ---------- */
  if (page === 'shop') {
    const c = new URLSearchParams(location.search).get('c') || 'all';
    const titles = { all: 'All gear', bags: 'Bags', accessories: 'Accessories', clothes: 'Clothes' };
    $('#shop-title').textContent = titles[c] || 'All gear';
    const descs = { bags: 'The D&R Ravebag. Phone, water, keys on you, hands free all night. VAT included, ships from the Netherlands.', accessories: 'Fans, ribbons, carabiners and bottlecaps for the Ravebag and the floor. VAT included, ships from the Netherlands.', clothes: 'D&R tees. Black, heavy, oversized, made for the floor.' };
    if (c !== 'all') setMeta((titles[c] || 'All gear') + ' · Dream & Rave', descs[c], '/shop?c=' + c);
    document.querySelectorAll('.tabs a').forEach(a => { if ((a.dataset.c) === c) a.setAttribute('aria-current', 'page'); });
    const list = D.products.filter(p => c === 'all' || p.cat === c);
    $('#shop-count').textContent = String(list.length).padStart(2, '0') + ' ITEMS';
    $('#shop-grid').innerHTML = list.map(card).join('');
    const banner = { bags: '/assets/media/scene-bag.webp', clothes: '/assets/media/scene-duo.webp', accessories: '/assets/media/scene-red.webp' }[c] || '/assets/media/scene-booth.webp';
    $('#shop-banner').src = banner;
  }

  /* ---------- product page ---------- */
  if (page === 'product') {
    const h = new URLSearchParams(location.search).get('p');
    const p = D.products.find(x => x.handle === h) || D.products[0];
    const pimg = p.images[0] ? (p.images[0].startsWith('/') ? location.origin + p.images[0] : D.img(p.images[0], 1200)) : null;
    setMeta(p.name + ' · Dream & Rave', `${p.line} ${p.story}`.replace(/\s+/g, ' ').slice(0, 155), '/product?p=' + p.handle, pimg);
    ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: location.origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Gear', item: location.origin + '/shop' },
      { '@type': 'ListItem', position: 3, name: p.name, item: location.origin + '/product?p=' + p.handle } ] });
    track('view_item', { handle: p.handle });
    const live = p.variants.length > 0;
    const opts = p.variants.map((v, i) => `<option value="${v.id}" ${v.soldOut ? 'disabled' : ''} ${i === p.variants.findIndex(x => !x.soldOut) ? 'selected' : ''}>${esc(v.title)}${v.soldOut ? ' · gone' : ''}</option>`).join('');
    $('#pdp').innerHTML = `
      <div class="pdp__gallery">${p.images.map((s, i) => `<img src="${img(s, 1400)}" alt="${esc(p.name)}, photo ${i + 1}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('')}</div>
      <div class="pdp__info">
        <span class="label">${esc(p.label)} · ${esc(p.cat)}</span>
        <div class="pdp__title" style="margin-top:10px"><h1>${esc(p.name)}</h1><span class="pdp__price" id="pdp-price">${eur(p.price)}</span></div>
        <p class="pdp__line">${esc(p.line)}</p>
        <p class="pdp__story">${esc(p.story)}</p>
        <dl class="specs">${p.specs.map(([k, v]) => `<dt>${esc(k)} /</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        <details class="acc"><summary>Details</summary><div class="acc__body">${esc(p.story)} ${p.handle === 'ravebag' ? 'Every bag ships with a fan and a bottlecap.' : ''}</div></details>
        ${p.care && !p.care.includes('TBD') ? `<details class="acc"><summary>Care</summary><div class="acc__body">${esc(p.care)}</div></details>` : ''}
        <details class="acc"><summary>Shipping &amp; returns</summary><div class="acc__body">Ships from the Netherlands. Delivery in 5–8 business days. All taxes included in the price, no import fees inside the EU. Full terms: <a href="${D.shop}/policies/shipping-policy">shipping</a> · <a href="${D.shop}/policies/refund-policy">returns</a>.</div></details>
        ${p.cat === 'clothes' ? `<details class="acc"><summary>Size guide</summary><div class="acc__body">Size chart lands with the drop.</div></details>` : ''}
        <div class="buy ${p.optionName && live ? '' : 'buy--single'}">
          ${p.optionName && live ? `<label class="sr-only" for="variant">${esc(p.optionName)}</label><select id="variant">${opts}</select>` : ''}
          <button class="btn" id="add" ${live ? '' : 'disabled'}>${live ? (p.cat === 'clothes' ? 'Size / Add' : 'Take it with you') : 'Dropping soon'}</button>
        </div>
      </div>`;
    const sel = $('#variant');
    const cur = () => sel ? +sel.value : p.variants[0]?.id;
    sel?.addEventListener('change', () => { const v = p.variants.find(v => v.id === cur()); $('#pdp-price').textContent = eur(v.price); });
    if (sel) sel.dispatchEvent(new Event('change'));
    $('#add').addEventListener('click', () => live && window.DRcart.add(cur()));
    // Product schema
    if (p.price != null) {
      const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, image: p.images.map(s => s.startsWith('/') ? location.origin + s : s), description: p.story, brand: { '@type': 'Brand', name: 'Dream & Rave' },
        sku: p.handle, offers: { '@type': 'AggregateOffer', offerCount: p.variants.length, url: location.origin + '/product?p=' + p.handle, priceCurrency: 'EUR', lowPrice: Math.min(...p.variants.map(v => v.price)), highPrice: Math.max(...p.variants.map(v => v.price)), availability: 'https://schema.org/InStock' } };
      const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    }
    $('#more').innerHTML = D.products.filter(x => x.handle !== p.handle && x.price != null).slice(0, 4).map(card).join('');
  }

  /* ---------- intro (home) ---------- */
  const intro = document.getElementById('intro');
  if (intro && !document.documentElement.classList.contains('no-intro')) {
    document.documentElement.style.overflow = 'hidden';
    const timers = []; const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const finish = () => { timers.forEach(clearTimeout); sessionStorage.setItem('dr-intro', '1'); intro.classList.add('done'); document.documentElement.style.overflow = ''; setTimeout(() => intro.remove(), 600); };
    intro.querySelector('.intro__skip').addEventListener('click', finish);
    addEventListener('keydown', e => { if (e.key === 'Escape') finish(); }, { once: true });
    const n = intro.querySelector('.intro__n'); const t0 = performance.now();
    requestAnimationFrame(() => intro.classList.add('loading'));
    const count = () => { const p = Math.min(1, (performance.now() - t0) / 900); n.textContent = String(Math.round(p * 100)).padStart(3, '0'); if (p < 1) requestAnimationFrame(count); };
    requestAnimationFrame(count);
    const imgs = [...intro.querySelectorAll('.intro__stack img')];
    at(1000, () => intro.classList.add('stacking'));
    imgs.forEach((im, i) => at(1050 + i * 140, () => im.classList.add('on')));
    at(1050 + imgs.length * 140 + 150, () => imgs.at(-1).classList.add('full'));
    at(1050 + imgs.length * 140 + 900, finish);
  } else intro?.remove();

  /* ---------- newsletter + reveal ---------- */
  document.addEventListener('submit', e => { if (e.target.matches('[data-news]')) track('newsletter_signup'); });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
