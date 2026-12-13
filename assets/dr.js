/* Dream & Rave theme JS. No dependencies. Uses Shopify's AJAX cart API. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const R = window.DR.routes;
  window.dataLayer = window.dataLayer || [];
  const track = (event, data = {}) => window.dataLayer.push({ event, ...data });
  const money = cents => (cents / 100).toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' });

  /* header goes solid after the hero */
  const hdr = $('#hdr');
  if (hdr && hdr.dataset.transparent === 'true') {
    const onScroll = () => hdr.classList.toggle('is-solid', scrollY > innerHeight * 0.6);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* cart drawer */
  const drawer = $('#drawer');
  const open = () => { drawer.hidden = false; requestAnimationFrame(() => drawer.classList.add('open')); $('[data-cart-close].drawer__x', drawer)?.focus(); };
  const close = () => { drawer.classList.remove('open'); setTimeout(() => drawer.hidden = true, 350); };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  async function render(cart) {
    cart = cart || await fetch(R.cart + '.js').then(r => r.json());
    document.querySelectorAll('.cart-count').forEach(n => n.textContent = cart.item_count);
    const box = $('#cart-items');
    box.innerHTML = cart.items.length ? cart.items.map((l, i) => `
      <div class="line">${l.image ? `<img src="${l.image.replace(/(\.[a-z]+)(\?|$)/i, '_200x$1$2')}" alt="">` : '<span></span>'}
        <div><a class="line__name" href="${l.url}">${esc(l.product_title)}</a>
        ${l.variant_title ? `<div class="label">${esc(l.variant_title)}</div>` : ''}
        <div class="qty"><button data-line="${i + 1}" data-q="${l.quantity - 1}" aria-label="${drawer.dataset.less}">−</button><span>${l.quantity}</span><button data-line="${i + 1}" data-q="${l.quantity + 1}" aria-label="${drawer.dataset.more}">+</button></div></div>
        <span>${money(l.final_line_price)}</span></div>`).join('')
      : `<p class="label" style="padding:24px 0">${drawer.dataset.empty}</p>`;
    $('#cart-total').textContent = money(cart.total_price);
    $('#checkout').toggleAttribute('disabled', !cart.items.length);
  }
  document.addEventListener('click', async e => {
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); await render(); open(); }
    if (e.target.closest('[data-cart-close]')) close();
    const q = e.target.closest('[data-line]');
    if (q) {
      const cart = await fetch(R.cart_change + '.js', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ line: +q.dataset.line, quantity: +q.dataset.q }) }).then(r => r.json());
      render(cart);
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && drawer?.classList.contains('open')) close(); });
  $('#checkout')?.addEventListener('click', () => track('begin_checkout'));

  /* product form: AJAX add, keep the page */
  document.querySelectorAll('form[data-product-form]').forEach(form => {
    const sel = form.querySelector('select[name="id"]');
    const btn = form.querySelector('[type="submit"]');
    const price = document.getElementById('pdp-price');
    const sync = () => {
      const o = sel?.selectedOptions[0]; if (!o) return;
      if (price && o.dataset.price) price.textContent = o.dataset.price;
      btn.disabled = o.dataset.available !== 'true';
      btn.textContent = o.dataset.available === 'true' ? btn.dataset.label : btn.dataset.soldout;
      const u = new URL(location.href); u.searchParams.set('variant', o.value); history.replaceState(null, '', u);
    };
    sel?.addEventListener('change', sync); sync();
    form.addEventListener('submit', async e => {
      e.preventDefault(); btn.setAttribute('aria-busy', 'true');
      const res = await fetch(R.cart_add + '.js', { method: 'POST', body: new FormData(form) });
      btn.removeAttribute('aria-busy');
      if (!res.ok) { form.submit(); return; }
      track('add_to_cart', { id: form.querySelector('[name="id"]').value });
      await render(); open();
    });
  });
  if (document.body.dataset.template === 'product') track('view_item');
  document.querySelectorAll('form[data-news]').forEach(f => f.addEventListener('submit', () => track('newsletter_signup')));

  /* reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  document.querySelectorAll('.rv').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  if (drawer) render();
})();
