/* Fofurice Laços · interações da demonstração (o tema Ipanema já traz menu, slideshow e carrinho prontos) */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FRETE_GRATIS = 150;

  /* toast */
  const toastEl = $('[data-toast]');
  let toastT;
  const toast = msg => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('is-on'), 3200);
  };

  /* barra de anúncio */
  const msgs = $$('.announce__msg');
  if (msgs.length > 1 && !reduce) {
    let i = 0;
    setInterval(() => {
      msgs[i].classList.remove('is-on');
      i = (i + 1) % msgs.length;
      msgs[i].classList.add('is-on');
    }, 4500);
  }

  /* mega menu */
  const items = $$('.nav__item.has-mega');
  const closeAll = except => items.forEach(li => {
    if (li === except) return;
    li.classList.remove('is-open');
    $('.nav__link', li).setAttribute('aria-expanded', 'false');
  });
  items.forEach(li => {
    const btn = $('.nav__link', li);
    let t;
    const open = () => { clearTimeout(t); closeAll(li); li.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); };
    const close = () => { t = setTimeout(() => { li.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }, 140); };
    li.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) open(); });
    li.addEventListener('mouseleave', close);
    btn.addEventListener('click', () => li.classList.contains('is-open') ? (clearTimeout(t), li.classList.remove('is-open'), btn.setAttribute('aria-expanded', 'false')) : open());
    li.addEventListener('focusout', e => { if (!li.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); closeDrawers(); } });

  /* gavetas */
  const drawers = $$('.drawer');
  let lastFocus;
  const openDrawer = id => {
    const d = document.getElementById(id);
    if (!d) return;
    lastFocus = document.activeElement;
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $$('[data-open="' + id + '"]').forEach(b => b.setAttribute('aria-expanded', 'true'));
    setTimeout(() => $('[data-close]', d)?.focus(), 60);
  };
  function closeDrawers() {
    drawers.forEach(d => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); });
    $$('[data-open]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', () => openDrawer(b.dataset.open)));
  drawers.forEach(d => {
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) closeDrawers(); });
  });

  /* banner rotativo */
  const hero = $('.hero');
  if (hero) {
    const slides = $$('.slide', hero), dots = $$('.hero__dots button', hero);
    let cur = 0, timer;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => { s.classList.toggle('is-on', i === cur); s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
      dots.forEach((d, i) => d.setAttribute('aria-selected', i === cur ? 'true' : 'false'));
    };
    const play = () => { if (reduce) return; clearInterval(timer); timer = setInterval(() => go(cur + 1), 6500); };
    const stop = () => clearInterval(timer);
    $('[data-hero-prev]', hero).addEventListener('click', () => { go(cur - 1); play(); });
    $('[data-hero-next]', hero).addEventListener('click', () => { go(cur + 1); play(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); play(); }));
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    hero.addEventListener('focusin', stop);
    let x0 = null;
    hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    hero.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
      x0 = null; play();
    });
    go(0); play();
  }

  /* sacola */
  const cart = [];
  const renderCart = () => {
    const list = $('[data-cart-list]');
    const qty = cart.reduce((a, i) => a + i.qty, 0);
    const total = cart.reduce((a, i) => a + i.qty * i.price, 0);
    $$('[data-cart-count]').forEach(el => { el.textContent = qty; el.classList.add('bump'); setTimeout(() => el.classList.remove('bump'), 250); });
    $('[data-cart-total]').textContent = brl(total);
    const falta = Math.max(0, FRETE_GRATIS - total);
    $('[data-ship-text]').innerHTML = falta > 0 ? `Faltam <b>${brl(falta)}</b> para o frete grátis em Brasília` : '<b>Oba! Frete grátis em Brasília</b> liberado';
    $('.ship-meter__bar span').style.width = Math.min(100, total / FRETE_GRATIS * 100) + '%';
    if (!cart.length) return;
    list.innerHTML = cart.map(i => `<li class="cart-item"><img src="${i.img}" alt=""><div><b>${i.name}</b><span>${i.variant ? i.variant + ' · ' : ''}${i.qty} un.</span></div><span class="cart-item__p">${brl(i.price * i.qty)}</span></li>`).join('');
  };
  const addToCart = item => {
    const key = item.name + '|' + (item.variant || '');
    const found = cart.find(i => i.key === key);
    if (found) found.qty += item.qty || 1; else cart.push({ ...item, key, qty: item.qty || 1 });
    renderCart();
    openDrawer('drawer-cart');
  };
  $$('[data-add]').forEach(b => b.addEventListener('click', () => addToCart(JSON.parse(b.dataset.add))));

  /* produto em destaque (home) */
  const feat = $('[data-feat]');
  if (feat) {
    const sel = { tone: 'Pastel', qty: 6, price: 69.9 };
    const upd = () => {
      $('[data-feat-tone]', feat).textContent = sel.tone;
      $('[data-feat-price]', feat).textContent = brl(sel.price);
      $('[data-feat-unit]', feat).textContent = brl(sel.price / sel.qty) + ' por laço';
    };
    $$('.pill', feat).forEach(p => p.addEventListener('click', () => {
      $$('.pill', p.parentElement).forEach(o => { o.classList.toggle('is-on', o === p); o.setAttribute('aria-checked', o === p ? 'true' : 'false'); });
      if (p.dataset.tone) sel.tone = p.dataset.tone;
      if (p.dataset.qty) { sel.qty = +p.dataset.qty; sel.price = +p.dataset.price; }
      upd();
    }));
    $('[data-feat-add]', feat).addEventListener('click', () => addToCart({ name: 'Potinho Presente', variant: `${sel.tone} · ${sel.qty} laços`, price: sel.price, img: 'assets/img/prod/potinho.jpg' }));
  }

  /* mapa Nuvemshop */
  const mapBtn = $('[data-map-toggle]');
  if (mapBtn) {
    const set = on => {
      document.body.classList.toggle('show-map', on);
      mapBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      $('span', mapBtn).textContent = on ? 'Esconder mapa' : 'Ver mapa Nuvemshop';
      try { sessionStorage.setItem('fl-map', on ? '1' : ''); } catch (e) {}
    };
    mapBtn.addEventListener('click', () => {
      const on = !document.body.classList.contains('show-map');
      set(on);
      if (on) toast('Cada etiqueta mostra a seção do Ipanema ou o app que monta aquele bloco.');
    });
    try { if (sessionStorage.getItem('fl-map')) set(true); } catch (e) {}
  }

  /* avisos da demonstração */
  $$('[data-demo-msg]').forEach(b => b.addEventListener('click', () => toast(b.dataset.demoMsg)));
  $$('[data-news]').forEach(f => f.addEventListener('submit', () => { toast('Prontinho! Na loja real, o e-mail entra na lista de clientes da Nuvemshop.'); f.reset(); }));

  window.FL = { addToCart, toast, brl, $, $$ };
})();
