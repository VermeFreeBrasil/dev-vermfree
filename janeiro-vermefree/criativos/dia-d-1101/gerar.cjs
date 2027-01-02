// Dia D 11/01/2027 · VermeFree · 10 estáticos + 3 versões de última chance (4:5, 1080x1350)
// Cada peça = 1 ideia visual. Cenas: Higgsfield gpt_image_2_6 em ia/ (fora do git, ids no LEIA.md). Produto real por cima.
// Uso: NODE_PATH=$(npm root -g) node gerar.cjs [01,02]  → final/ + prova.jpg
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
const B = __dirname, W = 1080, H = 1350, OUT = path.join(B, 'final'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const PA = u('fotos/p-adulto.png'), PK = u('fotos/p-kids.png'), OL = u('fotos/oleo-recorte.png'), LOGO = u('fotos/logo.png'), IA = n => u(`ia/${n}.png`);
const FONT = u('../../../dezembro-vermefree/criativos/perpetuo-s1/fontes/caprasimo.woff2');
const SIN = ' Sinais podem ter várias causas: na dúvida, procure um profissional de saúde.';
const base = `@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:'Inter Display',Inter,sans-serif;color:#153c2c}
.bg{position:absolute;left:0;top:0;width:1080px;height:1350px}
h1{position:absolute;font-family:Capra;font-weight:400;line-height:.96;letter-spacing:-1px}
h1.x{font-family:'Inter Display';font-weight:900;letter-spacing:-4px;line-height:.92}
.s{position:absolute;font-size:34px;line-height:1.25;font-weight:600}
.p{position:absolute}.p img{display:block;width:100%;position:relative}
.p:before{content:'';position:absolute;left:-3%;right:-5%;bottom:-3%;height:13%;background:radial-gradient(closest-side,#000c,#0006 55%,#0000);filter:blur(7px)}
.of{position:absolute;left:0;right:0;bottom:0;height:188px;padding:24px 48px 0;display:flex;align-items:flex-start;gap:28px}
.of .n{font-weight:900;font-size:100px;letter-spacing:-5px;line-height:.9;white-space:nowrap}.of .n i{font-style:normal;font-size:50px;letter-spacing:-1px;margin-left:10px}
.of .t{font-size:30px;line-height:1.18;font-weight:800;flex:1;padding-top:10px}.of .t b{display:block;font-weight:600;opacity:.85}
.of img{height:58px;margin-top:14px}
.lg{position:absolute;left:48px;right:48px;bottom:16px;font-family:Inter;font-size:16px;line-height:1.3;opacity:.8}
.uc{position:absolute;left:0;right:0;top:0;height:76px;background:#e0342b;color:#fff;font-weight:900;font-size:34px;display:flex;align-items:center;justify-content:center;letter-spacing:1px}`;
const of = (bg, fg, { sin = '', t1 = 'nos protocolos Adulto e Kids', t2 = 'Só na segunda, 11/01', n = '10%<i>OFF</i>', hi = fg, white = 0, br = '' } = {}) =>
 `<div class="of" style="background:${bg};color:${fg}"><div class="n" style="color:${hi}">${n}</div><div class="t">${t2}<b>${t1}</b></div><img src="${LOGO}" ${white ? 'style="filter:brightness(0) invert(1)"' : ''}><div class="lg">Válido em 11/01/2027, das 00h às 23h59 (Brasília), nos protocolos Adulto e Kids. Frete grátis acima de R$ 399; abaixo, R$ 15.${br}${sin}</div></div>`;
const P = (src, x, y, w, ex = '') => `<div class="p" style="left:${x}px;bottom:${H - y}px;width:${w}px;${ex}"><img src="${src}"></div>`;
const H1 = (t, x, y, s, c, ex = '', k = '') => `<h1 class="${k}" style="left:${x}px;top:${y}px;font-size:${s}px;color:${c};${ex}">${t}</h1>`;
const S = (t, x, y, w, c, ex = '') => `<div class="s" style="left:${x}px;top:${y}px;width:${w}px;color:${c};${ex}">${t}</div>`;
const UC = (t = 'ÚLTIMAS HORAS · SÓ ATÉ 23H59') => `<div class="uc">${t}</div>`;
const BR = ' Brinde: 1 óleo de alho por pedido feito em 11/01.';
const ult = 'Acaba hoje, 23h59';

const alho = uc => `<img class="bg" src="${IA('alho')}">${uc ? UC() : ''}` +
  H1(uc ? 'O presente<br>acaba hoje.' : 'Todo pedido<br>ganha presente.', 56, uc ? 112 : 56, uc ? 124 : 126, '#fff') +
  P(OL, 742, 1136, 262) +
  S('1 óleo de alho.<br>Sem valor mínimo.', 742, uc ? 520 : 500, 320, '#ffe3d6', 'font-weight:800') +
  of('#fff', '#153c2c', { hi: '#c4161c', t2: uc ? ult : 'Só na segunda, 11/01', br: BR });
const gel = uc => `<img class="bg" src="${IA('geladeira')}"><div class="bg" style="background:linear-gradient(90deg,#05070ccc,#05070c00 50%)"></div>${uc ? UC() : ''}` +
  (uc ? H1('Ainda dá<br>tempo.<br>Da oferta,<br>não do<br>doce.', 52, 130, 100, '#fff')
      : `<div class="s" style="left:56px;top:62px;font-size:44px;font-weight:300;color:#9fc4e8;letter-spacing:2px">23:47</div>` + H1('Quem<br>pediu<br>esse<br>doce?', 52, 126, 138, '#fff')) +
  S('Vontade de doce toda hora pode ser um sinal que vem de dentro.', 56, 672, 400, '#cfe0f2', 'font-size:30px') +
  P(PA, 44, 1146, 420) + of('#0b1622', '#fff', { hi: '#c6f24e', white: 1, sin: SIN, t2: uc ? ult : 'Só na segunda, 11/01' });
const dez = uc => `<div class="bg" style="background:${uc ? '#e0342b' : '#c6f24e'}"></div>` +
  H1(uc ? 'Até 23h59.' : 'Só na segunda.', 56, 50, 120, uc ? '#fff' : '#153c2c') +
  `<div style="position:absolute;left:6px;top:128px;font-weight:900;font-size:600px;letter-spacing:-44px;line-height:1;color:${uc ? '#fff' : '#153c2c'}">10<span style="font-size:370px;vertical-align:150px;letter-spacing:0;margin-left:40px">%</span></div>` +
  P(PA, 200, 1100, 690) +
  `<div class="of" style="height:220px;padding-top:26px;background:#153c2c;color:#fff;gap:0;justify-content:space-between">` +
  ['<b>10% OFF</b>nos protocolos', '<b>Óleo de alho</b>de brinde, sem mínimo', '<b>Frete grátis</b>acima de R$ 399'].map(t => `<div class="tt">${t}</div>`).join('') +
  `<div class="lg">Válido em 11/01/2027, das 00h às 23h59 (Brasília), nos protocolos Adulto e Kids. Frete de R$ 15 abaixo de R$ 399.${BR} vermefree.com.br</div></div><style>.tt{width:310px;font-size:27px;line-height:1.25;font-weight:600;color:#dcebd9}.tt b{display:block;font-weight:900;font-size:44px;letter-spacing:-1px;color:#c6f24e}</style>`;

const pecas = [
 ['01', 'o-d-e-de-dentro', `<img class="bg" src="${IA('letra')}" style="top:-10px">` + H1('O D é de dentro.', 0, 52, 128, '#fff3e4', 'width:1080px;text-align:center') +
   P(PA, 430, 1150, 600) + S('7 plantas + 1 aminoácido.<br>30 dias, em 2 fases.', 56, 0, 370, '#fff3e4', 'font-weight:800;font-size:31px;top:auto;bottom:214px') + of('#153c2c', '#fff', { hi: '#ffb27a', white: 1 })],
 ['02', 'raio-x-da-mala', `<div class="bg" style="background:#fff"></div><img class="bg" src="${IA('raiox')}" style="top:-72px">` + H1('Você voltou das férias.<br><span style="color:#2fa814">Ele veio junto?</span>', 52, 56, 94, '#0d2c6b', '', 'x') +
   P(PA, 630, 1166, 420) + S('Barriga inchada e gases depois<br>da viagem? Vale olhar por dentro.', 56, 1076, 560, '#0d2c6b', 'font-size:31px;font-weight:800;top:auto;bottom:204px') + of('#0d2c6b', '#fff', { hi: '#8dff4a', white: 1, sin: SIN })],
 ['03', 'todo-pedido-ganha', alho(0)],
 ['04', 'a-calca-nao-encolheu', `<img class="bg" src="${IA('botao')}">` + H1('A calça<br>não encolheu.', 52, 60, 150, '#16335c', '', 'x') +
   S('Barriga inchada todo fim de dia merece mais que um número maior.', 56, 985, 410, '#fff', 'font-size:33px;font-weight:800;text-shadow:0 2px 12px #0008') + P(PA, 520, 1166, 520) + of('#fff', '#16335c', { hi: '#c77a12', sin: SIN })],
 ['05', 'quem-pediu-esse-doce', gel(0)],
 ['06', 'desenhei-minha-barriga', `<div class="bg" style="background:#ecd98a"></div><img class="bg" src="${IA('desenho')}" >` + H1('“Mãe, desenhei<br>minha barriga.”', 0, 40, 100, '#5b2a86', 'width:1080px;text-align:center') +
   P(PK, 668, 1166, 372) + of('#5b2a86', '#fff', { hi: '#ffe04a', white: 1, t1: 'no VermeFree Kids, 2 a 9 anos', sin: ' Não substitui a orientação do pediatra.' })],
 ['07', 'cada-um-com-a-sua', `<img class="bg" src="${IA('escovas')}" style="top:58px"><img class="bg" src="${IA('escovas')}" style="top:-1291px;transform:scaleY(-1)">` + H1('Cada um com<br>a sua escova.<br><span style="color:#fff">E o seu protocolo.</span>', 52, 34, 94, '#0b3a5e') +
   P(PK, 760, 1060, 290) + P(PA, 392, 1092, 400) + of('#fff', '#0b3a5e', { hi: '#e2553f' })],
 ['08', 'dez-por-cento', dez(0)],
 ['09', 'segunda-eu-comeco', `<div class="bg" style="background:#a8703c"></div><img class="bg" src="${IA('calendario')}" style="top:-58px">` + H1('“Segunda eu começo.”<br><span style="color:#d3261f">Começou.</span>', 52, 32, 84, '#2a2018') +
   P(PA, 690, 1152, 370) + of('#d3261f', '#fff', { hi: '#fff', white: 1 })],
 ['10', 'fecha-23h59', `<img class="bg" src="${IA('porta')}">` + H1('Fecha<br>às 23h59.', 0, 190, 186, '#ffe9b8', 'width:1080px;text-align:center;text-shadow:0 0 50px #ffb52e66') +
   S('Depois, os 10% ficam lá dentro.', 0, 588, 1080, '#e9f3dc', 'text-align:center;font-size:42px;font-weight:700') + P(PA, 265, 1110, 550, 'filter:brightness(1.04)') + of('#ffc247', '#16281d', { t2: ult })],
 ['03b', 'ultima-chance-presente', alho(1)], ['05b', 'ultima-chance-geladeira', gel(1)], ['08b', 'ultima-chance-dez', dez(1)],
];
(async () => {
  const only = process.argv[2] && process.argv[2].split(','), b = await chromium.launch(), c = await b.newContext({ viewport: { width: W, height: H } });
  await Promise.all(pecas.filter(p => !only || only.includes(p[0])).map(async ([n, s, body]) => {
    const t = path.join(OUT, `.${n}.html`); fs.writeFileSync(t, `<meta charset=utf8><style>${base}</style>${body}`);
    const pg = await c.newPage(); await pg.goto('file://' + t); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(OUT, `vf-diad-jan-${n}-${s}.png`) }); await pg.close(); fs.unlinkSync(t);
  }));
  await b.close();
  execSync(`cd "${OUT}" && montage ${pecas.map(p => `vf-diad-jan-${p[0]}-${p[1]}.png`).filter(f => fs.existsSync(path.join(OUT, f))).join(' ')} -tile 5x -geometry 540x675+8+8 -quality 90 ../prova.jpg`);
})();
