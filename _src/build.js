// Monta index.html, produto.html e categoria.html a partir de _src/.
// Uso: node _src/build.js   (rodar na pasta fofurice-lacos)
const fs = require('fs');
const path = require('path');
const SRC = __dirname;
const OUT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');

const VELUDO = ['#F3EBD6', '#7A4A2E', '#B8641F', '#1F1D22', '#D21F2B', '#1F6B45', '#8EC3E3', '#E7A2B8'];
const P = {
  veludo:    { name: 'Laço de Veludo Clássico', img: 'veludo', alt: 'veludo-uso', price: 24.90, badge: 'Mais vendido', dots: VELUDO, rating: '4,9', n: 86 },
  faixinha:  { name: 'Faixinha de Veludo', img: 'faixinha', alt: 'faixinha-uso', price: 29.90, badge: 'Novo', dots: VELUDO, rating: '5,0', n: 41 },
  micro:     { name: 'Micro Lacinhos 3,5 cm · par', img: 'micro', alt: 'micro-uso', price: 16.90, badge: '0 a 6 meses', dots: ['#F4E6C8', '#F2C4D2', '#BFD9EE', '#CDB8E6', '#F6F2EA'], rating: '4,9', n: 64 },
  boutique:  { name: 'Laço Boutique de Gorgurão', img: 'boutique', alt: 'boutique-uso', price: 27.90, dots: ['#C9A3D9', '#F2C744', '#E86C96', '#2D3C8C', '#2E9E5B'], more: 7, rating: '4,8', n: 52 },
  cauda:     { name: 'Laço Cauda Longa de Veludo', img: 'cauda', alt: 'cauda-uso', price: 34.90, badge: 'Mãe e filha', dots: ['#1F6B45', '#22305A', '#D21F2B', '#8EC3E3'], rating: '4,9', n: 23 },
  potinho:   { name: 'Potinho Presente · 6 mini laços', img: 'potinho', alt: 'potinho-uso', price: 69.90, badge: 'Presente', rating: '5,0', n: 18 },
  rena:      { name: 'Tiara Rena de Natal', img: 'rena', alt: 'rena-uso', price: 44.90, badge: 'Natal', rating: '5,0', n: 9 },
  escolar:   { name: 'Kit Escolar Marinho e Verde · 2 laços', img: 'escolar', alt: 'escolar-uso', price: 49.90, old: 57.80, dots: ['#22305A', '#1F6B45', '#FFFFFF'], rating: '4,8', n: 31 },
  cetim:     { name: 'Laço de Cetim Perolado', img: 'cetim', alt: 'cetim-uso', price: 19.90, dots: ['#F6F1E4', '#F4C6D3', '#BFD9EE', '#CDB8E6', '#F6E8A8'], rating: '4,8', n: 37 },
  marinheira:{ name: 'Laço Marinheira Rosa', img: 'marinheira', alt: 'marinheira-uso', price: 29.90, dots: ['#F1C9D8', '#FFFFFF'], rating: '4,9', n: 15 },
  natal:     { name: 'Laço Natal Listrado', img: 'natal', alt: 'natal-uso', price: 26.90, badge: 'Natal', rating: '4,7', n: 12 },
};
const brl = v => 'R$ ' + v.toFixed(2).replace('.', ',');

function card(id, data = '') {
  let p = typeof id === 'string' ? P[id] : id;
  if (!p) throw new Error('produto sem dados: ' + id);
  const pix = brl(p.price * 0.95);
  // no máximo 6 bolinhas; o resto vira "+N" para caber no card de 2 colunas do celular
  if (p.dots && p.dots.length > 6) p = { ...p, more: (p.more || 0) + p.dots.length - 6, dots: p.dots.slice(0, 6) };
  const dots = p.dots ? `<ul class="card__dots" aria-label="${p.dots.length + (p.more || 0)} cores">${p.dots.map(c => `<li style="--dot:${c}"></li>`).join('')}${p.more ? `<li class="card__more">+${p.more}</li>` : ''}</ul>` : '<p class="card__dots card__dots--none">tamanho único</p>';
  const add = JSON.stringify({ name: p.name, price: p.price, img: `assets/img/prod/${p.img}.jpg` }).replace(/"/g, '&quot;');
  return `<article class="card"${data}>
          <div class="card__mwrap">
          <a class="card__media" href="produto.html">
            <img class="card__img" src="assets/img/prod/${p.img}.jpg" alt="${p.name}" width="800" height="800" loading="lazy">
            <img class="card__img card__img--alt" src="assets/img/prod/${p.alt}.jpg" alt="" width="800" height="800" loading="lazy">
            ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}${p.old ? `<span class="badge badge--off">-${Math.round((1 - p.price / p.old) * 100)}%</span>` : ''}
          </a>
          <button class="card__add" type="button" data-add="${add}" aria-label="Adicionar ${p.name} à sacola"><svg><use href="#i-plus"/></svg><span>Comprar</span></button>
          </div>
          <div class="card__body">
            ${dots}
            <h3 class="card__name"><a href="produto.html">${p.name}</a></h3>
            <p class="card__rate"><svg><use href="#i-star"/></svg> ${p.rating} <span>(${p.n})</span></p>
            <p class="card__price">${p.old ? `<s>${brl(p.old)}</s> ` : ''}<b>${brl(p.price)}</b></p>
            <p class="card__pix">${pix} no Pix</p>
          </div>
        </article>`;
}

function ruler() {
  // Laços aninhados na mesma escala + linhas de cota. 1 cm = U px.
  const U = 26, cx = 210, cy = 118;
  const sizes = [
    { cm: 13, c: '#6AAEDC', t: '13 cm' },
    { cm: 11, c: '#E3A72C', t: '11 cm' },
    { cm: 8, c: '#4FA07C', t: '8 cm' },
    { cm: 6, c: '#A98BDC', t: '6 cm' },
    { cm: 3.5, c: '#E27FA9', t: '3,5 cm' },
  ];
  let bows = '', dims = '';
  sizes.forEach((s, i) => {
    const w = s.cm * U, sc = w / 100;
    const tx = (cx - 100 * sc).toFixed(1), ty = (cy - 80 * sc).toFixed(1);
    bows += `<use href="#bow-line" transform="translate(${tx} ${ty}) scale(${sc.toFixed(3)})" style="--c:${s.c}"/>`;
    const y = 384 - i * 22, x1 = cx - w / 2, x2 = cx + w / 2;
    dims += `<g class="dim" style="--c:${s.c}"><path d="M${x1.toFixed(1)} ${y}H${x2.toFixed(1)}M${x1.toFixed(1)} ${y - 5}v10M${x2.toFixed(1)} ${y - 5}v10"/><rect x="${cx - 24}" y="${y - 8}" width="48" height="16" rx="8"/><text x="${cx}" y="${y + 4}">${s.t}</text></g>`;
  });
  return `<svg class="regua__svg" viewBox="0 0 420 400" role="img" aria-label="Cinco laços desenhados na mesma escala: 3,5, 6, 8, 11 e 13 centímetros">
          <defs><pattern id="mat" width="26" height="26" patternUnits="userSpaceOnUse" x="2" y="14"><path d="M26 0H0V26" fill="none" stroke="#4FA07C" stroke-opacity=".17" stroke-width="1"/></pattern><g id="bow-line"><g fill="var(--c)" fill-opacity=".09" stroke="var(--c)" stroke-width="1.6" stroke-linejoin="round">
            <path vector-effect="non-scaling-stroke" d="M96 84C90 97 82 107 73 115l12 2 4 8c7-13 11-26 11-39zM104 84c6 13 14 23 23 31l-12 2-4 8c-7-13-11-26-11-39z"/>
            <path vector-effect="non-scaling-stroke" d="M100 78C84 56 52 48 50 66s28 24 50 16zM100 78c16-22 48-30 50-12s-28 24-50 16z"/>
            <circle vector-effect="non-scaling-stroke" cx="100" cy="80" r="6"/></g></g></defs>
          <rect width="420" height="300" fill="url(#mat)"/>
          ${bows}
          ${dims}
        </svg>`;
}

const C = require('./catalogo.js');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function listing() {
  return C.L.map((p, i) => {
    const q = { ...p, dots: p.cores.length ? p.cores.map(k => C.COR[k][1]) : null };
    const data = ` data-i="${i}" data-name="${esc(p.name)}" data-price="${p.price}" data-sold="${p.sold}" data-d="${p.d}" data-cats="${p.cats.join(' ')}" data-tam="${p.tam}" data-idade="${p.idade.join(' ')}" data-cor="${p.cores.join(' ')}" data-fix="${p.fix.join(' ')}" data-pack="${p.pack.join(' ')}"`;
    return card(q, data);
  }).join('\n        ');
}

// laços desenhados na mesma escala da Régua (13 cm = 84 de 100)
const TAMS = ["3.5", "6", "8", "11", "13"]; // ordem fixa (chaves numéricas mudam de ordem em objetos)
const TAMCOR = { '3.5': '#E27FA9', '6': '#A98BDC', '8': '#4FA07C', '11': '#E3A72C', '13': '#6AAEDC' };
const TAMIDADE = { '3.5': '0 a 6 meses', '6': '6 meses a 2 anos', '8': '2 a 5 anos', '11': 'a partir de 4 anos', '13': 'meninas e mães' };
function sizes() {
  return TAMS.map(k => {
    const w = (parseFloat(k) * 84 / 13), h = w * 84 / 108;
    const bow = `<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#bow-out" x="${(50 - w / 2).toFixed(1)}" y="${(52 - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}"/></svg>`;
    return `<li><button class="size" type="button" data-size="${k}" aria-pressed="false" style="--c:${TAMCOR[k]}"><span class="size__disc">${bow}</span><b>${C.TAM[k][0]}</b><small>${TAMIDADE[k]}</small></button></li>`;
  }).join('\n          ');
}

function filters() {
  const box = (name, val, label, extra = '') => `<li><label class="fbox"><input type="checkbox" name="${name}" value="${val}"><span class="fbox__c"><svg><use href="#i-check"/></svg></span>${extra}<span class="fbox__t">${label}</span></label></li>`;
  const group = (key, title, ns, body, note = '') => `<details class="fgroup" open data-ns="${ns}">
          <summary>${title} <small class="fgroup__n" data-fcount="${key}"></small><svg><use href="#i-down"/></svg></summary>
          ${body}${note}
        </details>`;
  const cats = `<section class="fgroup fgroup--cats" data-ns="Categorias · subcategorias de Laços (lista nativa do filtro)">
          <p class="fgroup__h">Categoria</p>
          <ul class="fcats">
            <li><button type="button" class="fcat is-on" data-cat="">Todos os laços</button></li>
            ${Object.entries(C.CATS).map(([k, v]) => `<li><button type="button" class="fcat" data-cat="${k}">${v}</button></li>`).join('\n            ')}
          </ul>
        </section>`;
  const tam = group('tam', 'Tamanho', 'Filtro personalizado · campo Tamanho', `<ul class="flist flist--pills">${TAMS.map(k => [k, C.TAM[k]]).map(([k, v]) => `<li><label class="fpill"><input type="checkbox" name="tam" value="${k}"><span>${v[0]}</span></label></li>`).join('')}</ul>`, '<a class="fgroup__link" href="index.html#regua">Ver a Régua de fofura</a>');
  const idade = group('idade', 'Idade', 'Filtro personalizado · campo Idade', `<ul class="flist">${Object.entries(C.IDADE).map(([k, v]) => box('idade', k, v)).join('')}</ul>`);
  const cor = group('cor', 'Cor', 'Filtro de variação · Cor', `<ul class="flist flist--cores">${Object.entries(C.COR).map(([k, v]) => `<li><label class="fcor" title="${v[0]}"><input type="checkbox" name="cor" value="${k}"><span class="fcor__dot" style="--dot:${v[1]}"><svg><use href="#i-check"/></svg></span><span class="fcor__t">${v[0]}</span></label></li>`).join('')}</ul>`);
  const fix = group('fix', 'Fixação', 'Filtro de variação · Fixação', `<ul class="flist">${Object.entries(C.FIX).map(([k, v]) => box('fix', k, v)).join('')}</ul>`);
  const pack = group('pack', 'Pacote', 'Filtro de variação · Pacote (compra unitária ou em lote)', `<ul class="flist flist--pills">${Object.entries(C.PACK).map(([k, v]) => `<li><label class="fpill"><input type="checkbox" name="pack" value="${k}"><span>${v}</span></label></li>`).join('')}</ul>`, '<p class="fgroup__note">Trio, Kit 6 e Lote 12 saem com até 28% de desconto.</p>');
  const preco = group('preco', 'Preço', 'Filtro de preço (nativo)', `<div class="frange" data-range>
            <div class="frange__track"><span class="frange__fill"></span><input type="range" min="10" max="120" step="1" value="10" aria-label="Preço mínimo" data-min><input type="range" min="10" max="120" step="1" value="120" aria-label="Preço máximo" data-max></div>
            <p class="frange__v"><span>R$ <b data-min-v>10</b></span><span>até R$ <b data-max-v>120</b></span></p>
          </div>`);
  return [cats, tam, idade, cor, fix, pack, preco].join('\n        ');
}

function build(page) {
  let html = read(page);
  html = html.replace(/<!--@include head title="([^"]*)" desc="([^"]*)" -->/, (_, t, d) => read('head.html').replace(/\{\{title\}\}/g, t).replace(/\{\{desc\}\}/g, d));
  html = html.replace(/<!--@include (\w+)-->/g, (_, n) => read(n + '.html'));
  html = html.replace(/<!--@cards ([\w,]+)-->/g, (_, ids) => ids.split(',').map(card).join('\n        '));
  html = html.replace('<!--@ruler-->', ruler());
  html = html.replace('<!--@listing-->', listing).replace('<!--@sizes-->', sizes).replace('<!--@filters-->', filters).replace(/<!--@total-->/g, String(C.L.length));
  fs.writeFileSync(path.join(OUT, page), html);
  console.log('ok', page, (html.length / 1024).toFixed(0) + ' KB');
}
['index.html', 'produto.html', 'categoria.html'].forEach(build);
