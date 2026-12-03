/* Página de produto: galeria, variações (cor, fixação, pacote), frete, compre junto e filtro de avaliações */
(() => {
  const { addToCart, toast, brl, $, $$ } = window.FL;
  const BASE = 24.90, PIX = 0.95, PARCELAS = 3;
  // preço "de vitrine": arredonda para terminar em ,90
  const vitrine = v => Math.round(v) - 0.10;

  /* galeria */
  const main = $('[data-gallery-main]');
  const thumbs = $$('.gallery__thumbs button');
  let gi = 0;
  const show = (src, idx) => {
    if (main.getAttribute('src') === src) return;
    main.classList.add('is-fading');
    setTimeout(() => { main.src = src; main.onload = () => main.classList.remove('is-fading'); }, 120);
    thumbs.forEach((t, i) => t.classList.toggle('is-on', idx === undefined ? t.dataset.src === src : i === idx));
    const at = thumbs.findIndex(t => t.dataset.src === src);
    if (at > -1) gi = at;
  };
  thumbs.forEach((t, i) => t.addEventListener('click', () => show(t.dataset.src, i)));
  $('[data-gal-prev]').addEventListener('click', () => { gi = (gi - 1 + thumbs.length) % thumbs.length; show(thumbs[gi].dataset.src, gi); });
  $('[data-gal-next]').addEventListener('click', () => { gi = (gi + 1) % thumbs.length; show(thumbs[gi].dataset.src, gi); });

  /* variações */
  const val = name => $(`input[name="${name}"]:checked`);
  const state = () => {
    const cor = val('cor'), fix = val('fix'), pack = val('pack');
    const unit = BASE + (+fix.dataset.extra || 0);
    const units = +pack.dataset.units, off = +pack.dataset.off;
    const full = unit * units;
    const total = off ? vitrine(full * (1 - off)) : unit;
    return { cor: cor.value, img: cor.dataset.img, fix: fix.value, pack: pack.value, unit, units, off, full, total };
  };
  const render = () => {
    const s = state();
    $('[data-color-name]').textContent = s.cor;
    $('[data-fix-name]').textContent = s.fix;
    $('[data-price]').textContent = brl(s.total);
    const old = $('[data-old]'), save = $('[data-save]');
    old.hidden = save.hidden = !s.off;
    if (s.off) { old.textContent = brl(s.full); save.textContent = `economize ${brl(s.full - s.total)}`; }
    $('[data-pix]').textContent = brl(s.total * PIX);
    $('[data-inst]').textContent = brl(s.total / PARCELAS);
    // preços de cada pacote
    $$('input[name="pack"]').forEach(p => {
      const n = +p.dataset.units, o = +p.dataset.off;
      const t = o ? vitrine(s.unit * n * (1 - o)) : s.unit;
      const card = p.closest('.pack');
      $('[data-pack-price]', card).textContent = brl(t);
      $('[data-pack-unit]', card).textContent = n === 1 ? '1 laço' : `${n} laços · ${brl(t / n)} cada`;
    });
    $('.stock').lastChild.textContent = ` Últimas 4 unidades em ${s.cor.toLowerCase()}`;
    // compre junto acompanha a cor e a fixação escolhidas
    const cj1 = $('[data-cj-var]');
    if (cj1) {
      cj1.textContent = `${s.cor} · ${s.fix}`;
      const box = $('[data-cj] input[data-cj-name="Laço de Veludo Clássico"]');
      box.dataset.cjPrice = s.unit;
      $('.cj__p', box.closest('.cj__item')).textContent = brl(s.unit);
      cjRender();
    }
  };
  $$('input[name="cor"]').forEach(r => r.addEventListener('change', () => { show(r.dataset.img); render(); }));
  $$('input[name="fix"], input[name="pack"]').forEach(r => r.addEventListener('change', render));

  /* quantidade */
  const qIn = $('[data-qty-input]');
  const setQ = v => { qIn.value = Math.min(20, Math.max(1, v || 1)); };
  $('[data-qty-minus]').addEventListener('click', () => setQ(+qIn.value - 1));
  $('[data-qty-plus]').addEventListener('click', () => setQ(+qIn.value + 1));
  qIn.addEventListener('change', () => setQ(+qIn.value));

  $('[data-buy-add]').addEventListener('click', () => {
    const s = state();
    addToCart({ name: 'Laço de Veludo Clássico', variant: `${s.cor} · ${s.fix} · ${s.pack}`, price: s.total, img: s.img, qty: +qIn.value });
  });

  /* frete (valores de exemplo) */
  const cep = $('[data-cep]');
  cep.addEventListener('input', () => {
    const d = cep.value.replace(/\D/g, '').slice(0, 8);
    cep.value = d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  });
  $('[data-ship]').addEventListener('submit', () => {
    const d = cep.value.replace(/\D/g, '');
    const res = $('[data-ship-res]');
    if (d.length !== 8) { toast('Digite os 8 números do CEP.'); cep.focus(); return; }
    const df = +d.slice(0, 2) >= 70 && +d.slice(0, 2) <= 73;
    const rows = df
      ? [['Retirada no ateliê, Brasília', 'combine pelo WhatsApp', 'Grátis'], ['Motoboy no DF', '1 dia útil', 'R$ 12,00'], ['Correios PAC', '3 a 5 dias úteis', 'R$ 16,90']]
      : [['Correios PAC', '5 a 9 dias úteis', 'R$ 21,90'], ['Correios SEDEX', '2 a 4 dias úteis', 'R$ 34,90']];
    res.innerHTML = rows.map(r => `<li><div><b>${r[0]}</b><br><span>${r[1]}</span></div><b>${r[2]}</b></li>`).join('') + '<li><span>Valores de exemplo para a demonstração.</span></li>';
    res.hidden = false;
  });

  /* compre junto */
  const cj = $('[data-cj]');
  function cjRender() {
    if (!cj) return;
    const on = $$('input[type="checkbox"]', cj).filter(i => i.checked);
    const sum = on.reduce((a, i) => a + +i.dataset.cjPrice, 0);
    const disc = on.length >= 2 ? 0.10 : 0;
    const now = sum * (1 - disc);
    $('[data-cj-count]', cj).textContent = on.length === 1 ? '1 item · escolha mais um para ganhar 10%' : `${on.length} itens`;
    $('[data-cj-old]', cj).textContent = disc ? brl(sum) : '';
    $('[data-cj-now]', cj).textContent = brl(now);
    $('[data-cj-eco]', cj).textContent = disc ? `você economiza ${brl(sum - now)}` : 'sem desconto com 1 item';
    $('[data-cj-add]', cj).disabled = !on.length;
  }
  if (cj) {
    $$('input[type="checkbox"]', cj).forEach(i => i.addEventListener('change', cjRender));
    $('[data-cj-add]', cj).addEventListener('click', () => {
      const s = state();
      const on = $$('input[type="checkbox"]', cj).filter(i => i.checked);
      const disc = on.length >= 2 ? 0.9 : 1;
      on.forEach(i => addToCart({
        name: i.dataset.cjName,
        variant: (i.dataset.cjName.startsWith('Laço de Veludo') ? `${s.cor} · ${s.fix}` : s.cor) + (disc < 1 ? ' · compre junto -10%' : ''),
        price: +i.dataset.cjPrice * disc,
        img: $('img', i.closest('.cj__item')).getAttribute('src'),
      }));
    });
  }

  /* filtro de avaliações */
  $$('[data-rv]').forEach(b => b.addEventListener('click', () => {
    $$('[data-rv]').forEach(o => o.classList.toggle('is-on', o === b));
    $$('.rv').forEach(li => { li.hidden = b.dataset.rv !== 'all' && !li.dataset.tags.split(' ').includes(b.dataset.rv); });
  }));

  /* cor vinda da home (#cor-verde) */
  const pre = location.hash && $(location.hash);
  if (pre && pre.name === 'cor') { pre.checked = true; show(pre.dataset.img); history.replaceState(null, '', location.pathname); }
  render();
})();
