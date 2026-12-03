// Catálogo da categoria "Laços" usado em categoria.html.
// Cada campo de filtro corresponde a algo da Nuvemshop:
//   cats  = subcategorias de Laços        tam, idade = campos personalizados (filtros personalizados)
//   cores, fix, pack = variações do produto   price = filtro de preço nativo
const COR = {
  offwhite: ['Off-white', '#F3EBD6'], branco: ['Branco', '#FFFFFF'], rosa: ['Rosa bebê', '#F2B6C9'], pink: ['Pink', '#E0457B'],
  vermelho: ['Vermelho', '#D21F2B'], verde: ['Verde', '#1F6B45'], amarelo: ['Amarelo', '#F2C744'], azul: ['Azul bebê', '#8EC3E3'],
  royal: ['Azul royal', '#2346A8'], marinho: ['Marinho', '#22305A'], lilas: ['Lilás', '#C9A3D9'], caramelo: ['Caramelo', '#B8641F'],
  preto: ['Preto', '#1F1D22'],
};
const CATS = {
  veludo: 'Laços de veludo', gorgurao: 'Gorgurão', cetim: 'Cetim e organza', linho: 'Linho', escolares: 'Escolares',
  kits: 'Kits e lembrancinhas', natal: 'Natal',
};
const TAM = { '3.5': ['3,5 cm', 'Micro'], '6': ['5 a 6 cm', 'Pequeno'], '8': ['8 cm', 'Médio'], '11': ['11 cm', 'Boutique'], '13': ['13 cm', 'Cauda longa'] };
const IDADE = { r: '0 a 6 meses', b: '6 meses a 2 anos', m: '2 a 5 anos', g: '5 anos ou mais', mae: 'Para a mãe' };
const FIX = { bico: 'Bico de pato', hair: 'Hairclip', faixa: 'Na faixinha', colar: 'De colar' };
const PACK = { u: 'Unidade', t: 'Trio', k6: 'Kit 6', l12: 'Lote 12' };
const V8 = ['offwhite', 'caramelo', 'preto', 'vermelho', 'verde', 'azul', 'rosa', 'marinho'];
const LOTE = ['u', 't', 'k6', 'l12'];

// ordem = "Destaques"; sold = mais vendidos; d = dias desde o lançamento (mais recentes)
const L = [
  { id: 'veludo', name: 'Laço de Veludo Clássico', img: 'veludo', alt: 'veludo-uso', price: 24.90, badge: 'Mais vendido', cats: ['veludo', 'natal'], tam: '8', idade: ['m', 'g', 'mae'], cores: V8, fix: ['bico', 'hair', 'faixa'], pack: LOTE, rating: '4,9', n: 86, sold: 340, d: 400 },
  { id: 'faixinha', name: 'Faixinha de Veludo', img: 'faixinha', alt: 'faixinha-uso', price: 29.90, badge: 'Novo', cats: ['veludo'], tam: '6', idade: ['r', 'b'], cores: V8, fix: ['faixa'], pack: ['u', 't'], rating: '5,0', n: 41, sold: 120, d: 12 },
  { id: 'colar', name: 'Lacinho de Colar de Veludo · 3,5 cm', img: 'colar', alt: 'colar-uso', price: 12.90, badge: '0 a 6 meses', cats: ['veludo'], tam: '3.5', idade: ['r'], cores: ['vermelho', 'rosa', 'caramelo', 'preto'], fix: ['colar'], pack: LOTE, rating: '4,9', n: 27, sold: 150, d: 30 },
  { id: 'micro', name: 'Micro Lacinhos de Gorgurão · par', img: 'micro', alt: 'micro-uso', price: 16.90, cats: ['gorgurao'], tam: '3.5', idade: ['r'], cores: ['offwhite', 'rosa', 'azul', 'lilas', 'branco'], fix: ['hair', 'colar'], pack: LOTE, rating: '4,9', n: 64, sold: 210, d: 300 },
  { id: 'cauda', name: 'Laço Cauda Longa de Veludo', img: 'cauda', alt: 'cauda-uso', price: 34.90, badge: 'Mãe e filha', cats: ['veludo', 'natal'], tam: '13', idade: ['g', 'mae'], cores: ['verde', 'marinho', 'vermelho', 'azul'], fix: ['bico'], pack: ['u'], rating: '4,9', n: 23, sold: 95, d: 60 },
  { id: 'boutique', name: 'Laço Boutique de Gorgurão', img: 'boutique', alt: 'boutique-uso', price: 27.90, cats: ['gorgurao'], tam: '11', idade: ['m', 'g'], cores: ['lilas', 'amarelo', 'pink', 'royal', 'verde', 'rosa', 'vermelho', 'azul'], more: 4, fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 52, sold: 180, d: 500 },
  { id: 'cartela', name: 'Laços de Veludo na Cartela · 6 cm', img: 'cartela', alt: 'cartela-uso', price: 21.90, cats: ['veludo'], tam: '6', idade: ['b', 'm'], cores: ['caramelo', 'offwhite', 'branco', 'marinho', 'rosa', 'pink'], fix: ['bico', 'hair'], pack: LOTE, rating: '5,0', n: 19, sold: 70, d: 8 },
  { id: 'pequeno', name: 'Laço de Veludo Pequeno', img: 'pequeno', alt: 'pequeno-uso', price: 19.90, cats: ['veludo'], tam: '6', idade: ['b', 'm'], cores: ['verde', 'amarelo', 'royal', 'vermelho', 'rosa'], fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 33, sold: 130, d: 90 },
  { id: 'gorgurao', name: 'Laço de Gorgurão Médio', img: 'gorgurao', alt: 'gorgurao-uso', price: 18.90, cats: ['gorgurao'], tam: '8', idade: ['m', 'g'], cores: ['azul', 'pink', 'rosa', 'royal', 'lilas', 'amarelo', 'vermelho', 'verde'], more: 12, fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 58, sold: 260, d: 700 },
  { id: 'natal', name: 'Laço Natal Listrado', img: 'natal', alt: 'natal-uso', price: 26.90, badge: 'Natal', cats: ['gorgurao', 'natal'], tam: '11', idade: ['m', 'g', 'mae'], cores: [], fix: ['bico'], pack: ['u', 't'], rating: '4,7', n: 12, sold: 60, d: 20 },
  { id: 'cetim', name: 'Laço de Cetim Perolado', img: 'cetim', alt: 'cetim-uso', price: 19.90, cats: ['cetim'], tam: '8', idade: ['m', 'g'], cores: ['offwhite', 'rosa', 'azul', 'lilas', 'amarelo', 'branco'], fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 37, sold: 110, d: 150 },
  { id: 'cetim-mini', name: 'Lacinho de Cetim Pastel', img: 'cetim-mini', alt: 'cetim-mini-uso', price: 14.90, cats: ['cetim'], tam: '6', idade: ['r', 'b'], cores: ['branco', 'azul', 'lilas', 'rosa', 'amarelo'], fix: ['hair', 'colar'], pack: LOTE, rating: '4,9', n: 21, sold: 85, d: 140 },
  { id: 'cauda-gorgurao', name: 'Laço Cauda Longa de Gorgurão', img: 'cauda-gorgurao', alt: 'cauda-gorgurao-uso', price: 29.90, badge: 'Novo', cats: ['gorgurao'], tam: '13', idade: ['g', 'mae'], cores: ['pink', 'rosa', 'azul'], fix: ['bico'], pack: ['u', 't'], rating: '5,0', n: 6, sold: 25, d: 4 },
  { id: 'duplo', name: 'Laço Duplo de Gorgurão', img: 'duplo', alt: 'duplo-uso', price: 24.90, cats: ['gorgurao'], tam: '8', idade: ['m', 'g'], cores: ['pink', 'royal', 'verde', 'marinho'], fix: ['bico'], pack: ['u', 't', 'k6'], rating: '4,8', n: 18, sold: 66, d: 210 },
  { id: 'escolar', name: 'Kit Escolar Marinho e Verde · 2 laços', img: 'escolar', alt: 'escolar-uso', price: 49.90, old: 57.80, cats: ['escolares', 'kits'], tam: '8', idade: ['m', 'g'], cores: ['marinho', 'verde', 'branco'], fix: ['bico'], pack: ['u'], rating: '4,8', n: 31, sold: 140, d: 250 },
  { id: 'poa', name: 'Laço Poá Marinho', img: 'poa', alt: 'poa-uso', price: 22.90, cats: ['gorgurao', 'escolares'], tam: '8', idade: ['m', 'g'], cores: ['marinho'], fix: ['bico', 'hair'], pack: ['u', 't'], rating: '4,9', n: 14, sold: 48, d: 180 },
  { id: 'marinheira', name: 'Laço Marinheira Rosa', img: 'marinheira', alt: 'marinheira-uso', price: 29.90, cats: ['cetim'], tam: '8', idade: ['m', 'g', 'mae'], cores: ['rosa', 'branco'], fix: ['bico'], pack: ['u'], rating: '4,9', n: 15, sold: 52, d: 120 },
  { id: 'linho', name: 'Laço de Linho Rústico', img: 'linho', alt: 'linho-uso', price: 22.90, cats: ['linho'], tam: '8', idade: ['b', 'm', 'g'], cores: ['lilas', 'rosa', 'offwhite'], fix: ['bico', 'hair'], pack: ['u', 't'], rating: '4,7', n: 9, sold: 30, d: 160 },
  { id: 'organza', name: 'Laço de Organza Branco · batizado', img: 'organza', alt: 'organza-uso', price: 24.90, cats: ['cetim'], tam: '8', idade: ['r', 'b', 'm'], cores: ['branco'], fix: ['bico', 'hair', 'faixa'], pack: ['u'], rating: '5,0', n: 11, sold: 40, d: 75 },
  { id: 'perolas', name: 'Laço Boutique com Pérolas', img: 'perolas', alt: 'perolas-uso', price: 32.90, cats: ['gorgurao'], tam: '11', idade: ['g', 'mae'], cores: ['vermelho', 'preto'], fix: ['bico'], pack: ['u'], rating: '4,8', n: 8, sold: 22, d: 45 },
  { id: 'maxi', name: 'Laço Maxi de Veludo', img: 'maxi', alt: 'maxi-uso', price: 32.90, cats: ['veludo', 'natal'], tam: '11', idade: ['g', 'mae'], cores: ['vermelho', 'verde', 'marinho', 'preto'], fix: ['bico'], pack: ['u', 't'], rating: '4,9', n: 17, sold: 75, d: 35 },
  { id: 'fitinha', name: 'Laço Fitinha de Veludo', img: 'fitinha', alt: 'fitinha-uso', price: 17.90, cats: ['veludo'], tam: '6', idade: ['b', 'm'], cores: ['vermelho', 'verde', 'royal'], fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 13, sold: 58, d: 50 },
  { id: 'nylon', name: 'Faixinha de Nylon com Lacinho', img: 'nylon', alt: 'nylon-uso', price: 22.90, cats: ['gorgurao'], tam: '6', idade: ['r', 'b'], cores: ['azul', 'lilas', 'verde', 'rosa', 'pink'], fix: ['faixa'], pack: LOTE, rating: '4,9', n: 29, sold: 160, d: 260 },
  { id: 'brasil', name: 'Laço Verde e Amarelo com Glitter', img: 'brasil', alt: 'brasil-uso', price: 21.90, cats: ['gorgurao'], tam: '8', idade: ['m', 'g', 'mae'], cores: ['verde', 'amarelo'], fix: ['bico', 'hair'], pack: LOTE, rating: '4,8', n: 24, sold: 90, d: 190 },
  { id: 'trio', name: 'Trio Gorgurão Cores Vivas', img: 'trio', alt: 'trio-uso', price: 44.90, cats: ['gorgurao', 'kits'], tam: '6', idade: ['b', 'm'], cores: ['royal', 'verde', 'vermelho'], fix: ['bico'], pack: ['u'], rating: '4,9', n: 16, sold: 64, d: 110 },
  { id: 'cartela10', name: 'Cartela com 10 Micro Lacinhos', img: 'cartela10', alt: 'cartela10-uso', price: 59.90, badge: 'Lembrancinha', cats: ['gorgurao', 'kits'], tam: '3.5', idade: ['r', 'b'], cores: ['rosa', 'lilas', 'amarelo', 'azul', 'offwhite'], fix: ['hair'], pack: ['u'], rating: '5,0', n: 20, sold: 88, d: 100 },
  { id: 'kit12', name: 'Kit 12 Laços para Lembrancinha', img: 'kit12', alt: 'kit12-uso', price: 119.90, old: 142.80, cats: ['gorgurao', 'kits'], tam: '6', idade: ['b', 'm', 'g'], cores: ['pink', 'rosa', 'lilas', 'amarelo', 'caramelo'], more: 8, fix: ['bico'], pack: ['u'], rating: '4,9', n: 10, sold: 34, d: 70 },
];
module.exports = { COR, CATS, TAM, IDADE, FIX, PACK, L };
