/* Página de categoria: filtros, ordenação, páginas e painel de filtros no celular.
   Na loja real tudo isso vem da Nuvemshop; aqui só simula o comportamento. */
(() => {
  const { $, $$ } = window.FL;
  const PER_PAGE = 12;
  const PRICE = [10, 120];
  const LABEL = {
    tam: { '3.5': '3,5 cm', '6': '5 a 6 cm', '8': '8 cm', '11': '11 cm', '13': '13 cm' },
    idade: { r: '0 a 6 meses', b: '6 meses a 2 anos', m: '2 a 5 anos', g: '5 anos ou mais', mae: 'Para a mãe' },
    fix: { bico: 'Bico de pato', hair: 'Hairclip', faixa: 'Na faixinha', colar: 'De colar' },
    pack: { u: 'Unidade', t: 'Trio', k6: 'Kit 6', l12: 'Lote 12' },
  };
  const KEYS = ['tam', 'idade', 'cor', 'fix', 'pack'];
  const DATA = { tam: 'tam', idade: 'idade', cor: 'cor', fix: 'fix', pack: 'pack' };

  const grid = $('[data-grid]');
  const cards = $$('.card', grid);
  const st = { cat: '', tam: new Set(), idade: new Set(), cor: new Set(), fix: new Set(), pack: new Set(), min: PRICE[0], max: PRICE[1], sort: 'dest', page: 1 };

  const catName = k => $(`.fcat[data-cat="${k}"]`)?.textContent.trim() || '';
  const corName = k => $(`input[name="cor"][value="${k}"]`)?.closest('label').title || k;
  const nameOf = (key, v) => key === 'cor' ? corName(v) : LABEL[key][v];
  const brl0 = v => 'R$ ' + v;

  /* ---------- filtro ---------- */
  const has = (card, key, set) => {
    if (!set.size) return true;
    const vals = card.dataset[DATA[key]].split(' ');
    return [...set].some(v => vals.includes(v));
  };
  const match = c => {
    if (st.cat && !c.dataset.cats.split(' ').includes(st.cat)) return false;
    const p = +c.dataset.price;
    if (p < st.min || (st.max < PRICE[1] && p > st.max)) return false;
    return KEYS.every(k => has(c, k, st[k]));
  };
  const SORT = {
    dest: (a, b) => a.dataset.i - b.dataset.i,
    sold: (a, b) => b.dataset.sold - a.dataset.sold,
    new: (a, b) => a.dataset.d - b.dataset.d,
    low: (a, b) => a.dataset.price - b.dataset.price,
    high: (a, b) => b.dataset.price - a.dataset.price,
    az: (a, b) => a.dataset.name.localeCompare(b.dataset.name, 'pt-BR'),
  };

  const activeCount = () => KEYS.reduce((n, k) => n + st[k].size, 0) + (st.cat ? 1 : 0) + (st.min > PRICE[0] || st.max < PRICE[1] ? 1 : 0);

  function render(scroll) {
    const list = cards.filter(match).sort(SORT[st.sort]);
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    st.page = Math.min(st.page, pages);
    const from = (st.page - 1) * PER_PAGE;
    const show = new Set(list.slice(from, from + PER_PAGE));
    list.forEach(c => grid.appendChild(c));
    cards.forEach(c => { c.hidden = !show.has(c); });

    // contagens
    const n = list.length;
    $$('[data-count]').forEach(el => { el.textContent = n; });
    $$('[data-count-btn]').forEach(el => { el.textContent = n; });
    $('[data-count-word]').textContent = n === 1 ? 'laço' : 'laços';
    $('[data-empty]').hidden = n > 0;
    grid.hidden = n === 0;

    // título e caminho acompanham a subcategoria
    const sub = st.cat ? catName(st.cat) : '';
    $('[data-plp-title]').textContent = sub || 'Laços';
    $('[data-crumb-sub]').textContent = sub;
    $('[data-crumb-sub]').hidden = $('[data-crumb-sep]').hidden = !sub;
    document.title = (sub || 'Laços') + ' · Fofurice Laços';

    // estado dos controles
    $$('.fcat').forEach(b => { const on = b.dataset.cat === st.cat; b.classList.toggle('is-on', on); b.setAttribute('aria-current', on ? 'true' : 'false'); });
    KEYS.forEach(k => {
      $$(`input[name="${k}"]`).forEach(i => { i.checked = st[k].has(i.value); });
      const badge = $(`[data-fcount="${k}"]`);
      if (badge) badge.textContent = st[k].size ? st[k].size : '';
    });
    $$('.size').forEach(b => b.setAttribute('aria-pressed', st.tam.has(b.dataset.size) ? 'true' : 'false'));
    const pBadge = $('[data-fcount="preco"]');
    if (pBadge) pBadge.textContent = st.min > PRICE[0] || st.max < PRICE[1] ? '1' : '';
    syncRange();

    const act = activeCount();
    const an = $('[data-active-n]');
    an.textContent = act; an.hidden = !act;

    // chips dos filtros ativos
    const chips = [];
    if (st.cat) chips.push(['cat', st.cat, sub]);
    KEYS.forEach(k => st[k].forEach(v => chips.push([k, v, nameOf(k, v)])));
    if (st.min > PRICE[0] || st.max < PRICE[1]) chips.push(['preco', '', `${brl0(st.min)} a ${brl0(st.max)}${st.max === PRICE[1] ? '+' : ''}`]);
    const ul = $('[data-active]');
    ul.innerHTML = chips.map(([k, v, t]) => `<li><button type="button" data-rm="${k}" data-v="${v}" aria-label="Remover filtro ${t}">${t}<svg><use href="#i-close"/></svg></button></li>`).join('')
      + (chips.length > 1 ? '<li><button type="button" class="plp-active__clear" data-clear>Limpar tudo</button></li>' : '');
    ul.hidden = !chips.length;

    pager(pages);
    writeHash();
    if (scroll) $('.plp-bar').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- páginas ---------- */
  function pager(pages) {
    const nav = $('[data-pager]');
    if (pages < 2) { nav.innerHTML = ''; return; }
    let h = `<button type="button" class="pager__b" data-page="${st.page - 1}" ${st.page === 1 ? 'disabled' : ''} aria-label="Página anterior"><svg><use href="#i-left"/></svg></button>`;
    for (let i = 1; i <= pages; i++) h += `<button type="button" class="pager__b${i === st.page ? ' is-on' : ''}" data-page="${i}" ${i === st.page ? 'aria-current="page"' : ''}>${i}</button>`;
    h += `<button type="button" class="pager__b" data-page="${st.page + 1}" ${st.page === pages ? 'disabled' : ''} aria-label="Próxima página"><svg><use href="#i-right"/></svg></button>`;
    nav.innerHTML = h;
  }
  $('[data-pager]').addEventListener('click', e => {
    const b = e.target.closest('[data-page]');
    if (!b || b.disabled) return;
    st.page = +b.dataset.page;
    render(true);
  });

  /* ---------- controles ---------- */
  const reset = () => { st.cat = ''; KEYS.forEach(k => st[k].clear()); st.min = PRICE[0]; st.max = PRICE[1]; st.page = 1; };
  document.addEventListener('click', e => {
    const cat = e.target.closest('.fcat');
    if (cat) { st.cat = cat.dataset.cat; st.page = 1; render(); return; }
    const size = e.target.closest('.size');
    if (size) { const v = size.dataset.size; st.tam.has(v) ? st.tam.delete(v) : st.tam.add(v); st.page = 1; render(); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm) {
      const k = rm.dataset.rm;
      if (k === 'cat') st.cat = ''; else if (k === 'preco') { st.min = PRICE[0]; st.max = PRICE[1]; } else st[k].delete(rm.dataset.v);
      st.page = 1; render(); return;
    }
    if (e.target.closest('[data-clear]')) { reset(); render(); }
  });
  KEYS.forEach(k => $$(`input[name="${k}"]`).forEach(i => i.addEventListener('change', () => {
    i.checked ? st[k].add(i.value) : st[k].delete(i.value);
    st.page = 1; render();
  })));
  $('[data-sort]').addEventListener('change', e => { st.sort = e.target.value; st.page = 1; render(); });

  /* preço: dois controles sobre a mesma trilha */
  const rMin = $('[data-min]'), rMax = $('[data-max]');
  function syncRange() {
    rMin.value = st.min; rMax.value = st.max;
    $('[data-min-v]').textContent = st.min;
    $('[data-max-v]').textContent = st.max === PRICE[1] ? PRICE[1] + '+' : st.max;
    const span = PRICE[1] - PRICE[0];
    const fill = $('.frange__fill');
    fill.style.left = ((st.min - PRICE[0]) / span * 100) + '%';
    fill.style.right = ((PRICE[1] - st.max) / span * 100) + '%';
  }
  let rT;
  const onRange = () => {
    let a = +rMin.value, b = +rMax.value;
    if (a > b - 5) { if (document.activeElement === rMin) a = b - 5; else b = a + 5; }
    st.min = a; st.max = b; st.page = 1;
    syncRange();
    clearTimeout(rT); rT = setTimeout(() => render(), 120);
  };
  rMin.addEventListener('input', onRange);
  rMax.addEventListener('input', onRange);

  /* ---------- painel de filtros no celular ---------- */
  const openBtn = $('[data-filters-open]');
  const panel = $('#filtros');
  const isDrawer = () => matchMedia('(max-width: 900px)').matches;
  const setOpen = on => {
    document.body.classList.toggle('filters-open', on);
    openBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    document.body.style.overflow = on ? 'hidden' : '';
    if (on) setTimeout(() => $('[data-filters-close]', panel)?.focus(), 60); else if (isDrawer()) openBtn.focus();
  };
  openBtn.addEventListener('click', () => setOpen(true));
  $$('[data-filters-close]').forEach(b => b.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('filters-open')) setOpen(false); });
  // no celular os grupos começam fechados, menos categoria e tamanho
  if (isDrawer()) $$('details.fgroup', panel).forEach((d, i) => { if (i > 0) d.open = false; });

  /* ---------- endereço (#tam=3.5&cat=veludo), usado pelo menu ---------- */
  let writing = false;
  function readHash() {
    reset();
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.get('cat') && $(`.fcat[data-cat="${q.get('cat')}"]`)) st.cat = q.get('cat');
    KEYS.forEach(k => (q.get(k) || '').split(',').filter(Boolean).forEach(v => { if ($(`input[name="${k}"][value="${v}"]`)) st[k].add(v); }));
    if (q.get('min')) st.min = Math.max(PRICE[0], +q.get('min'));
    if (q.get('max')) st.max = Math.min(PRICE[1], +q.get('max'));
  }
  function writeHash() {
    const q = new URLSearchParams();
    if (st.cat) q.set('cat', st.cat);
    KEYS.forEach(k => { if (st[k].size) q.set(k, [...st[k]].join(',')); });
    if (st.min > PRICE[0]) q.set('min', st.min);
    if (st.max < PRICE[1]) q.set('max', st.max);
    const h = q.toString();
    writing = true;
    history.replaceState(null, '', location.pathname + (h ? '#' + decodeURIComponent(h) : ''));
    writing = false;
  }
  window.addEventListener('hashchange', () => { if (writing) return; readHash(); render(); window.scrollTo(0, 0); });

  readHash();
  render();
})();
