/* Dream & Rave front-end. No framework. Cart lives in localStorage and checks out
   through a Shopify cart permalink (dreamandrave.com/cart/<variant>:<qty>,...). */
(() => {
  const D = window.DR, I = window.DRi18n, t = I.t;
  const $ = (s, r = document) => r.querySelector(s);
  const eur = n => I.money(n);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = (src, w) => src.startsWith('/') ? src : D.img(src, w);
  window.dataLayer = window.dataLayer || [];
  const setMeta = (title, desc, path, image) => {
    document.title = title;
    const m = (sel, attr, val) => { const el = document.querySelector(sel); if (el && val) el.setAttribute(attr, val); };
    m('meta[name="description"]', 'content', desc); m('meta[property="og:title"]', 'content', title); m('meta[name="twitter:title"]', 'content', title);
    m('meta[property="og:description"]', 'content', desc); m('meta[name="twitter:description"]', 'content', desc);
    const url = I.url(path); m('link[rel="canonical"]', 'href', url); m('meta[property="og:url"]', 'content', url);
    if (image) { m('meta[property="og:image"]', 'content', image); m('meta[name="twitter:image"]', 'content', image); }
    // one URL per language (?lang=xx), English is x-default
    document.querySelectorAll('link[rel="alternate"][hreflang], meta[property="og:locale:alternate"]').forEach(e => e.remove());
    const OG = { en: 'en_GB', de: 'de_DE', fr: 'fr_FR', es: 'es_ES', 'pt-BR': 'pt_BR' };
    const head = document.head;
    I.LANGS.forEach(([l]) => { const a = document.createElement('link'); a.rel = 'alternate'; a.hreflang = l; a.href = I.url(path, l); head.appendChild(a); });
    const xd = document.createElement('link'); xd.rel = 'alternate'; xd.hreflang = 'x-default'; xd.href = I.url(path, 'en'); head.appendChild(xd);
    m('meta[property="og:locale"]', 'content', OG[I.lang]);
    I.LANGS.filter(([l]) => l !== I.lang).forEach(([l]) => { const e = document.createElement('meta'); e.setAttribute('property', 'og:locale:alternate'); e.content = OG[l]; head.appendChild(e); });
  };
  const PAGE_META = { home: ['mHomeT', 'mHomeD', '/'], faq: ['mFaqT', 'mFaqD', '/faq'], orders: ['mOdT', 'mOdD', '/order-delivery'], 404: ['m404T', 'nfH', '/404'] };
  const ld = obj => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(obj); document.head.appendChild(s); };
  const track = (event, data = {}) => window.dataLayer.push({ event, ...data });

  /* ---------- header / footer / drawer ---------- */
  const page = document.body.dataset.page;
  const PAY = [['spidealwero', 'iDEAL | Wero'], ['bancontact', 'Bancontact'], ['sofort', 'SOFORT'], ['american_express', 'American Express'], ['apple_pay', 'Apple Pay'], ['bizum', 'Bizum'], ['blik', 'BLIK'], ['google_pay', 'Google Pay'], ['klarna', 'Klarna'], ['maestro', 'Maestro'], ['master', 'Mastercard'], ['mobilepay', 'MobilePay'], ['paypal', 'PayPal'], ['satispay', 'Satispay'], ['shopify_pay', 'Shop Pay'], ['unionpay', 'UnionPay'], ['visa', 'Visa']];
  const langSel = id => `<label class="sr-only" for="${id}">${t('locLang')}</label><select class="pill-sel" id="${id}" data-set="l">${I.LANGS.map(([k, n]) => `<option value="${k}" ${k === I.lang ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
  const curSel = id => `<label class="sr-only" for="${id}">${t('currency')}</label><select class="pill-sel" id="${id}" data-set="cur">${I.CURS.map(c => `<option value="${c}" ${c === I.cur ? 'selected' : ''}>${c}</option>`).join('')}</select>`;
  const header = `
  <a class="skip" href="#main">${t('skip')}</a>
  <header class="site-header${page === 'home' ? '' : ' solid'}" id="hdr">
    <a class="logo" href="/" aria-label="Dream &amp; Rave, home"><img src="/assets/media/logo.svg" alt="D&amp;R" width="58" height="36"></a>
    <nav class="nav" aria-label="Main">
      <a href="/"${page === 'home' ? ' aria-current="page"' : ''}>${t('home')}</a>
      <a href="/shop"${page === 'shop' || page === 'product' ? ' aria-current="page"' : ''}>${t('gear')}</a>
      <a class="hide-sm" href="/order-delivery"${page === 'orders' ? ' aria-current="page"' : ''}>${t('orders')}</a>
    </nav>
    <div class="hdr-r">
      <div class="loc-sel">${langSel('hdr-l')}${curSel('hdr-c')}</div>
      <button type="button" class="bag-pill" data-cart-open aria-haspopup="dialog">${t('bag')} (<span class="cart-count">0</span>)</button>
    </div>
  </header>`;
  const footer = `
  <section class="foot-photo">
    <img src="/assets/media/u-stage.webp" alt="" loading="lazy">
    <span class="label">52.3676° N · 4.9041° E</span>
    <p class="h-xl">${t('footPhoto')}</p>
  </section>
  <footer class="site-footer">
    <div class="foot-grid">
      <div class="news">
        <h3>${t('newsH')}</h3>
        <p>${t('newsP')}</p>
        <form method="post" action="${D.shop}/contact#contact_form" accept-charset="UTF-8" data-news>
          <input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓">
          <input type="hidden" name="contact[tags]" value="newsletter">
          <label class="sr-only" for="news-email">${t('email')}</label>
          <input id="news-email" type="email" name="contact[email]" placeholder="${t('email')}" required autocomplete="email">
          <button type="submit" aria-label="${t('signUp')}">→</button>
        </form>
      </div>
      <div><h3>${t('gear')}</h3><ul>
        <li><a href="/shop">${t('all')}</a></li><li><a href="/shop?c=bags">${t('bags')}</a></li>
        <li><a href="/shop?c=accessories">${t('accessories')}</a></li><li><a href="/shop?c=clothes">${t('clothes')}</a></li></ul></div>
      <div><h3>${t('help')}</h3><ul>
        <li><a href="/order-delivery">${t('orders')}</a></li>
        <li><a href="/faq">${t('faq')}</a></li>
        <li><a href="${D.shop}/policies/refund-policy">${t('returns')}</a></li>
        <li><a href="${D.shop}/pages/contact">${t('contact')}</a></li></ul></div>
      <div><h3>D&amp;R</h3><ul>
        <li><a href="/#manifesto">${t('about')}</a></li>
        <li><a href="https://www.instagram.com/dreamandraveofficial/" rel="noopener">Instagram</a></li>
        <li><a href="https://www.tiktok.com/@dreamandraveofficial" rel="noopener">TikTok</a></li></ul></div>
    </div>
    <div class="foot-trust">
      <div class="tax"><h3>${t('taxH')}</h3><p>${t('taxP')}</p></div>
      <div class="pay"><h3 class="sr-only">${t('payH')}</h3><ul class="pay__list" aria-label="${t('payH')}">${PAY.map(([k, n]) => `<li><img src="/assets/pay/${k}.svg" alt="${n}" width="38" height="24" decoding="async"></li>`).join('')}</ul></div>
    </div>
    <div class="foot-bottom">
      <nav aria-label="Legal">
        <a href="${D.shop}/policies/terms-of-service">${t('terms')}</a><a href="${D.shop}/policies/privacy-policy">${t('privacy')}</a>
        <a href="${D.shop}/policies/refund-policy">${t('refunds')}</a><a href="${D.shop}/policies/shipping-policy">${t('shipping')}</a><a href="${D.shop}/policies/legal-notice">${t('legal')}</a>
      </nav>
      <div class="loc-sel loc-sel--foot">${langSel('ft-l')}${curSel('ft-c')}</div>
    </div>
    <p class="legal-id">© ${new Date().getFullYear()} Dream &amp; Rave · ${t('vatLine')} KvK 91932130 · VAT NL865821392B01 · info@dreamandrave.com</p>
  </footer>
  <div class="drawer" id="drawer" role="dialog" aria-modal="true" aria-label="${t('yourBag')}" hidden>
    <div class="drawer__bg" data-cart-close></div>
    <div class="drawer__panel">
      <div class="drawer__head"><span class="label" style="color:var(--white)">${t('yourBag')}</span><button data-cart-close aria-label="${t('close')}">✕</button></div>
      <div class="drawer__items" id="cart-items"></div>
      <div class="drawer__foot">
        <div class="row"><span class="label">${t('subtotal')}</span><span id="cart-total" class="pdp__price">${eur(0)}</span></div>
        <a class="btn" id="checkout" href="#">${t('checkout')}</a>
        <span class="label" style="font-size:12px">${t('shipCalc')}</span>
      </div>
    </div>
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
  I.apply();
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  if (PAGE_META[page]) { const [tk, dk, path] = PAGE_META[page]; setMeta(t(tk), t(dk), path); }

  /* ---------- language + currency: two inline selects ---------- */
  document.querySelectorAll('[data-set]').forEach(s => s.addEventListener('change', () => I.set({ [s.dataset.set]: s.value })));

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
        <div class="qty"><button data-q="${l.id}" data-d="-1" aria-label="${t('oneLess')}">−</button><span>${l.q}</span><button data-q="${l.id}" data-d="1" aria-label="${t('oneMore')}">+</button></div></div>
        <span>${eur(f.v.price * l.q)}</span></div>`;
    }).join('') : `<p class="label" style="padding:24px 0">${t('empty')}</p>`;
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
        ${p.isNew ? `<span class="card__tag">${t('newTag')}</span>` : ''}
        <img src="${img(p.images[0], 700)}" alt="${esc(p.name)}" loading="lazy">
        ${p.images[1] ? `<img src="${img(p.images[1], 700)}" alt="" loading="lazy" aria-hidden="true">` : ''}
      </div>
      <div class="card__meta"><span class="card__name">${esc(p.name)}</span><span class="card__price">${eur(p.price)}</span></div>
    </a>`;
  document.querySelectorAll('[data-grid]').forEach(g => {
    const want = g.dataset.grid.split(',');
    g.innerHTML = want.map(h => D.products.find(p => p.handle === h)).filter(Boolean).map(card).join('');
  });

  /* ---------- shop page ---------- */
  if (page === 'shop') {
    const c = new URLSearchParams(location.search).get('c') || 'all';
    const titles = { all: t('allGear'), bags: t('bags'), accessories: t('accessories'), clothes: t('clothes') };
    $('#shop-title').textContent = titles[c] || t('allGear');
    const descs = { all: t('mShopD'), bags: t('mBagsD'), accessories: t('mAccD'), clothes: t('mClothesD') };
    setMeta((titles[c] || t('allGear')) + ' · Dream & Rave', descs[c] || descs.all, c === 'all' ? '/shop' : '/shop?c=' + c);
    document.querySelectorAll('.tabs a').forEach(a => { if ((a.dataset.c) === c) a.setAttribute('aria-current', 'page'); });
    const list = D.products.filter(p => c === 'all' || p.cat === c);
    const grid = $('#shop-grid'), q = $('#shop-q'), none = $('#shop-none');
    const norm = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const hay = p => norm([p.name, t(p.cat), p._en.name, p._en.line, p._en.story, p.cat, p.line, p.story, (p.specs || []).flat().join(' '), p.variants.map(v => v.title).join(' ')].join(' '));
    const show = () => {
      const words = norm(q.value).split(/\s+/).filter(Boolean);
      const hits = words.length ? list.filter(p => words.every(w => hay(p).includes(w))) : list;
      grid.innerHTML = hits.map(card).join('');
      grid.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
      none.hidden = hits.length > 0;
      $('#shop-count').textContent = String(hits.length).padStart(2, '0') + ' ' + (words.length ? t('results') : t('items'));
    };
    q.placeholder = t('searchPh');
    const q0 = new URLSearchParams(location.search).get('q'); if (q0) q.value = q0;
    q.addEventListener('input', () => { show(); const u = new URL(location); q.value ? u.searchParams.set('q', q.value) : u.searchParams.delete('q'); history.replaceState(null, '', u); });
    $('#shop-search').addEventListener('submit', e => { e.preventDefault(); q.blur(); });
    show();
    const banner = { bags: '/assets/media/scene-bag.webp', clothes: '/assets/media/scene-duo.webp', accessories: '/assets/media/u-room.webp' }[c] || '/assets/media/u-dj.webp';
    $('#shop-banner').src = banner;
  }

  /* ---------- product page ---------- */
  if (page === 'product') {
    const h = new URLSearchParams(location.search).get('p');
    const p = D.products.find(x => x.handle === h) || D.products[0];
    const pimg = p.images[0] ? (p.images[0].startsWith('/') ? location.origin + p.images[0] : D.img(p.images[0], 1200)) : null;
    setMeta(p.name + ' · Dream & Rave', `${p.line} ${p.story}`.replace(/\s+/g, ' ').slice(0, 155), '/product?p=' + p.handle, pimg);
    ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('home'), item: I.url('/') },
      { '@type': 'ListItem', position: 2, name: t('gear'), item: I.url('/shop') },
      { '@type': 'ListItem', position: 3, name: p.name, item: I.url('/product?p=' + p.handle) } ] });
    track('view_item', { handle: p.handle });
    const live = p.variants.length > 0;
    const opts = p.variants.map((v, i) => `<option value="${v.id}" ${v.soldOut ? 'disabled' : ''} ${i === p.variants.findIndex(x => !x.soldOut) ? 'selected' : ''}>${esc(v.title)}${v.soldOut ? ' · ' + t('gone') : ''}</option>`).join('');
    $('#pdp').innerHTML = `
      <div class="pdp__gallery">${p.images.map((s, i) => `<img src="${img(s, 1400)}" alt="${esc(p.name)} ${i + 1}/${p.images.length}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`).join('')}</div>
      <div class="pdp__info">
        <span class="label">${p.label.startsWith('DROP') ? esc(p.label) + ' · ' : ''}${esc(t(p.cat))}</span>
        <div class="pdp__title" style="margin-top:10px"><h1>${esc(p.name)}</h1><span class="pdp__price" id="pdp-price">${eur(p.price)}</span></div>
        <p class="pdp__line">${esc(p.line)}</p>
        <p class="pdp__story">${esc(p.story)}</p>
        <dl class="specs">${p.specs.map(([k, v]) => `<dt>${esc(k)} /</dt><dd>${esc(v)}</dd>`).join('')}</dl>
        <details class="acc"><summary>${t('details')}</summary><div class="acc__body">${esc(p.story)} ${p.handle === 'ravebag' ? t('fanCap') : ''}</div></details>
        ${p.care && !p.care.includes('TBD') ? `<details class="acc"><summary>${t('care')}</summary><div class="acc__body">${esc(p.care)}</div></details>` : ''}
        <details class="acc"><summary>${t('shipRet')}</summary><div class="acc__body">${t('shipBody')} <a href="/order-delivery">${t('orders')}</a> · <a href="${D.shop}/policies/refund-policy">${t('returns')}</a></div></details>
        ${p.cat === 'clothes' ? `<details class="acc"><summary>${t('sizeGuide')}</summary><div class="acc__body">${t('sizeSoon')}</div></details>` : ''}
        <div class="buy ${p.optionName && live ? '' : 'buy--single'}">
          ${p.optionName && live ? `<label class="sr-only" for="variant">${esc(p.optionName)}</label><select id="variant">${opts}</select>` : ''}
          <button class="btn" id="add" ${live ? '' : 'disabled'}>${live ? (p.cat === 'clothes' ? t('sizeAdd') : t('takeIt')) : t('dropping')}</button>
        </div>
        <p class="tax-note"><strong>${t('taxH')}:</strong> ${t('taxP')}</p>
      </div>`;
    const sel = $('#variant');
    const cur = () => sel ? +sel.value : p.variants[0]?.id;
    sel?.addEventListener('change', () => { const v = p.variants.find(v => v.id === cur()); $('#pdp-price').textContent = eur(v.price); });
    if (sel) sel.dispatchEvent(new Event('change'));
    $('#add').addEventListener('click', () => live && window.DRcart.add(cur()));
    // Product schema
    if (p.price != null) {
      const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name, image: p.images.map(s => s.startsWith('/') ? location.origin + s : s), description: p.story, inLanguage: I.lang, brand: { '@type': 'Brand', name: 'Dream & Rave' },
        sku: p.handle, offers: { '@type': 'AggregateOffer', offerCount: p.variants.length, url: I.url('/product?p=' + p.handle), priceCurrency: 'EUR', lowPrice: Math.min(...p.variants.map(v => v.price)), highPrice: Math.max(...p.variants.map(v => v.price)), availability: 'https://schema.org/InStock' } };
      const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
    }
    $('#more').innerHTML = D.products.filter(x => x.handle !== p.handle && x.price != null).slice(0, 4).map(card).join('');
  }


  /* ---------- reviews (real, from Judge.me) ---------- */
  const C = window.DRcontent;
  const dn = type => { try { return new Intl.DisplayNames([I.lang], { type }); } catch { return { of: x => x }; } };
  const region = dn('region'), langName = dn('language'), dateF = new Intl.DateTimeFormat(I.lang, { day: 'numeric', month: 'short', year: 'numeric' });
  document.querySelectorAll('[data-reviews]').forEach(box => {
    box.innerHTML = C.reviews.map(r => `
      <figure class="rev">
        <div class="rev__stars" aria-label="5/5">★★★★★</div>
        ${r.t ? `<p class="rev__t">${esc(r.t)}</p>` : ''}
        <blockquote class="rev__b">${esc(r.b)}</blockquote>
        <figcaption><span class="rev__n">${esc(r.n)}</span><span class="label">${esc(region.of(r.c))} · ${esc(dateF.format(new Date(r.d)))}${r.v ? ' · ' + t('verified') : ''}</span>
        ${r.from ? `<span class="rev__tr">${esc(t('trFrom').replace('{l}', langName.of(r.from)))}</span>` : ''}</figcaption>
      </figure>`).join('');
    const wrap = box.closest('.reviews');
    wrap?.querySelectorAll('[data-rev]').forEach(b => b.addEventListener('click', () => {
      const w = box.querySelector('.rev')?.getBoundingClientRect().width || 320;
      box.scrollBy({ left: (+b.dataset.rev) * (w + 12), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
  });

  /* ---------- FAQ (from the store's own policies) ---------- */
  document.querySelectorAll('[data-faq]').forEach(box => {
    const n = +box.dataset.faq || C.faq.length;
    box.innerHTML = C.faq.slice(0, n).map(([q, a]) => `<details class="acc faq__q"><summary>${esc(q)}</summary><div class="acc__body">${esc(a)}</div></details>`).join('');
  });
  if (page === 'faq') ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: C.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

  /* ---------- order & delivery story ---------- */
  const story = $('.story');
  if (story) {
    const steps = [...story.querySelectorAll('.step')];
    const nodes = [...story.querySelectorAll('.rail__node')];
    const num = $('.story__num i', story), bars = [...story.querySelectorAll('.rail__line i, .story__mline i')];
    let active = -1;
    const setActive = i => {
      if (i === active) return; active = i;
      steps.forEach((s, k) => s.classList.toggle('is-on', k === i));
      nodes.forEach((n, k) => { n.classList.toggle('is-on', k === i); n.classList.toggle('is-past', k < i); });
      if (num) { num.classList.remove('flip'); void num.offsetWidth; num.textContent = String(i + 1).padStart(2, '0'); num.classList.add('flip'); }
    };
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const mid = innerHeight * 0.55;
      let i = 0; steps.forEach((s, k) => { if (s.getBoundingClientRect().top < mid) i = k; });
      setActive(i);
      const r = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      bars.forEach(b => b.style.transform = `scaleY(${p})`);
      document.documentElement.style.setProperty('--story-p', p.toFixed(3));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener('resize', onScroll); onScroll();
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

  /* ---------- keep the language on internal links ---------- */
  if (I.lang !== 'en') {
    const fix = root => root.querySelectorAll('a[href^="/"]').forEach(a => { if (!a.dataset.l) { const u = new URL(a.getAttribute('href'), location.origin); u.searchParams.set('lang', I.lang); a.setAttribute('href', u.pathname + u.search + u.hash); a.dataset.l = 1; } });
    fix(document); new MutationObserver(() => fix(document)).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- newsletter + reveal ---------- */
  document.addEventListener('submit', e => { if (e.target.matches('[data-news]')) track('newsletter_signup'); });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();

/* v9: shrink the cover type so the longest line fits in any language */
(function () {
  const h = document.querySelector('.hero__type'); if (!h) return;
  const fit = () => {
    h.style.fontSize = '';
    const vw = document.documentElement.clientWidth, pad = vw * 0.03;
    let max = 0;
    h.querySelectorAll('span').forEach(s => { const r = document.createRange(); r.selectNodeContents(s); const b = r.getBoundingClientRect(); max = Math.max(max, b.right); });
    if (max > vw - pad) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * (vw - pad) / max) + 'px';
  };
  const go = () => requestAnimationFrame(fit);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go);
  addEventListener('resize', go); go();
})();
