// Perpétuo VermeFree · semana 1 · 15 estáticos (conceito "Por dentro", ajustes do Pedro 30/11:
// crianças sim, antes e depois sim, plantas do protocolo no lugar de alimentos genéricos, linha pet).
// Cena do Higgsfield SEM produto; produto = PNG real do site por cima. Copy só do que o site diz. Sem preço (regra de 04/12).
// Uso: NODE_PATH=$(npm root -g) node gerar15.cjs [4x5|9x16]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, FMT = process.argv[2] || '4x5';
const W = 1080, H = FMT === '9x16' ? 1920 : 1350, T = H > 1500;
const OUT = path.join(B, 'final-' + FMT); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const C = { deep: '#153C2C', green: '#5EBC43', lime: '#C0DE96', ink: '#1D2A22', red: '#E4572E' };
const P = { adulto: 'fotos/vf-pv2-adulto.png', k59: 'fotos/vf-pv2-kids-5a9.png', k24: 'fotos/vf-pv2-kids-2a4.png', fam: 'fotos/vf-pv2-kit-familia.png' };
// 04/12 (Pedro): nenhum anúncio com preço. No lugar do preço, uma linha de benefício do site.
const PR = { adulto: 'Protocolo de 30 dias, em 2 fases', k59: 'Dose por idade, a partir de 2 anos', k24: 'Dose por idade, a partir de 2 anos' };
const DISC = 'Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.';
const top = T ? 230 : 0; // área segura extra no 9:16

const pecas = [
  { n: '01', slug: 'intestino-sinais', bg: 'c1-intestino', fit: 'intest', prod: 'adulto', pos: 'bl', pw: 520, dark: 'none', disc: 1,
    h: 'Eles moram no intestino.<br><em>E dão sinais.</em>', hc: 1,
    tags: [['Barriga inchada e gases', 'l', 380], ['Cansaço sem explicação', 'r', 480], ['Vontade de doce fora do normal', 'l', 600], ['Intestino desregulado', 'r', 700]],
    b: 'Protocolo natural de <b>30 dias</b>, no ritmo da lua nova.', price: 'adulto', cta: 'Conheça o protocolo' },
  { n: '02', slug: 'antes-depois-intestino', bg: 's4', prod: 'adulto', pos: 'bc', pw: 330, dark: 'bottom', htop: 735,
    split: ['Sem cuidado', 'Com o protocolo'],
    h: 'Cuide de dentro,<br><em>no ritmo da lua nova.</em>', hcenter: 1,
    lists: [['Barriga inchada', 'Gases', 'Cansaço'], ['7 plantas', 'Apoio ao fígado', '30 dias com app']],
    price: 'adulto', cta: 'Conheça o protocolo', ctaC: 1 },
  { n: '03', slug: 'grafico-lua-nova', bg: 's15', prod: 'adulto', pos: 'br', pw: 470, dark: 'none',
    h: 'Desparasitação é rotina:<br><em>de 1 a 4 vezes por ano.</em>', chart: 1,
    b: 'Duas fases de 15 dias, <b>com o app</b> avisando cada dose.', price: 'adulto', cta: 'Conheça o protocolo', box: 'l' },
  { n: '04', slug: 'kids-quarto-noite', bg: 'c2-quarto', prod: 'k59', pos: 'br', pw: 500, dark: 'both', disc: 1,
    h: 'Sono agitado.<br>Coceira à noite.<br><em>Ranger de dentes.</em>', sub: 'Podem ser sinais de verme em criança.',
    b: 'VermeFree Kids: <b>plantas em dose de criança</b>, sem açúcar, por 30 dias.', price: 'k59', note: 'Kids 5 a 9 anos · também para 2 a 4 anos', cta: 'Conheça o Kids', box: 'l' },
  { n: '05', slug: 'kids-antes-depois', bg: 's5', prod: 'k59', pos: 'br', pw: 390, dark: 'bottom', disc: 1, htop: 880,
    split: ['Noite agitada', 'Manhã tranquila'],
    h: 'Noite agitada<br><em>pode ter um motivo.</em>', sub: 'Sono agitado e coceira à noite podem ser sinais de verme em criança.', subw: 560,
    price: 'k59', cta: 'Conheça o Kids', box: 'l', boxb: 100 },
  { n: '06', slug: 'kids-barriga', bg: 's6', prod: 'k24', pos: 'br', pw: 470, dark: 'top', disc: 1,
    h: 'Dor de barriga<br><em>de novo?</em>', sub: 'Barriga inchada e falta de apetite podem ser sinais de verme em criança.',
    b: 'VermeFree Kids: <b>suplemento natural</b>, dose por idade, a partir de 2 anos.', price: 'k24', note: 'Kids 2 a 4 anos · também para 5 a 9 anos', cta: 'Conheça o Kids', box: 'l' },
  { n: '07', slug: 'kids-coceira-noite', bg: 's7', prod: 'k59', pos: 'br', pw: 480, dark: 'both', disc: 1,
    h: 'Coceira no bumbum<br><em>à noite?</em>', sub: 'Pode ser sinal de verme em criança.',
    b: '<b>6 plantas</b> em 2 tinturas, com dose ajustada para a idade.', price: 'k59', cta: 'Conheça o Kids', box: 'l' },
  { n: '08', slug: 'kids-no-suco', bg: 's8', prod: 'k24', pos: 'br', pw: 470, dark: 'top',
    h: 'Simples de dar:<br><em>no suco, 3x ao dia.</em>', sub: 'Sabor que a criança aceita, sem açúcar e sem adoçante químico.',
    b: 'Dose pela idade, com <b>seringa dosadora</b> e calendário no app.', price: 'k24', cta: 'Conheça o Kids', box: 'l' },
  { n: '09', slug: 'plantas-7', bg: 's9', prod: 'adulto', pos: 'cc', pw: 520, dark: 'top',
    h: '7 plantas.<br><em>Nada escondido.</em>', hc: 1,
    leg: 'Nogueira Negra · Cravo · Erva-Santa-Maria · Absinto · Berberis · Orégano · Cardo Mariano',
    price: 'adulto', cta: 'Veja o que tem dentro', ctaC: 1 },
  { n: '10', slug: 'plantas-kids', bg: 's10', prod: 'k59', pos: 'bc', pw: 400, dark: 'none', light: 1, htop: 470, stTop: 640,
    h: '6 plantas<br><em>em dose de criança.</em>', hc: 1, stats: [['6', 'plantas'], ['2', 'tinturas'], ['0', 'açúcar']],
    price: 'k59', cta: 'Conheça o Kids', ctaC: 1 },
  { n: '11', slug: 'nogueira-cravo', bg: 's11', prod: 'adulto', pos: 'br', pw: 480, dark: 'bottom',
    h: 'Nogueira Negra e Cravo.', hpos: 'mid2',
    sub: 'A erva-base da fitoterapia tradicional de desparasitação e um dos compostos mais estudados, o eugenol. No protocolo VermeFree.',
    price: 'adulto', cta: 'Conheça o protocolo', box: 'l', boxlow: 1 },
  { n: '12', slug: 'familia-plantas', bg: 's10', prod: 'fam', pos: 'bc', pw: 580, dark: 'none', light: 1, htop: 440,
    h: 'Um protocolo natural<br><em>para cada idade da casa.</em>', hc: 1, sub: 'Adulto a partir de 10 anos · Kids de 2 a 4 e de 5 a 9 anos.',
    cta: 'Protocolos para a família', ctaC: 1 },
  { n: '13', slug: 'pet-cachorro-familia', bg: 's12', prod: 'fam', pos: 'bc', pw: 700, dark: 'top',
    h: 'O cachorro toma vermífugo.<br><em>E a família?</em>', sub: 'Quem tem pet em casa também entra na rotina de desparasitação, de 1 a 4 vezes por ano.',
    cta: 'Protocolos para a família', ctaC: 1 },
  { n: '14', slug: 'pet-gato-crianca', bg: 's13', prod: 'k24', pos: 'br', pw: 460, dark: 'top',
    h: 'Pet em casa,<br><em>criança no chão.</em>', sub: 'Os pequenos também entram no cuidado: VermeFree Kids a partir de 2 anos.',
    price: 'k24', cta: 'Conheça o Kids', box: 'l' },
  { n: '15', slug: 'pet-vermifugo-em-dia', bg: 's14', prod: 'adulto', pos: 'br', pw: 470, dark: 'top',
    h: 'O vermífugo do pet está em dia.<br><em>E o seu cuidado?</em>', sub: 'Protocolo natural de 30 dias, com 7 plantas.',
    price: 'adulto', cta: 'Conheça o protocolo', box: 'l' },
];

const css = p => `
@font-face{font-family:Capra;src:url(${u('fontes/caprasimo.woff2')})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:Inter,sans-serif;position:relative;color:${p.light ? C.deep : '#fff'};background:${p.light ? '#F7F3EA' : '#092e1d'}}
${p.fit === 'intest' ? `body{background:radial-gradient(ellipse 70% 55% at 50% 45%,#1d5a3e,#092e1d 80%)}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:translateY(${T ? 330 : 150}px) scale(.84);transform-origin:50% 0;-webkit-mask-image:radial-gradient(ellipse 60% 55% at 50% 38%,#000 55%,transparent 100%)}`
  : `.bg{position:absolute;left:0;width:100%;top:${T ? (H - 1350) / 2 : 0}px;height:1350px;object-fit:cover}
${T ? `body{background:${p.light ? '#F7F3EA' : '#0b1f16'}}.ext{position:absolute;left:0;right:0;top:0;height:${(H - 1350) / 2 + 2}px;background:${p.light ? '#F7F3EA' : '#0b1f16'}}.ext2{position:absolute;left:0;right:0;bottom:0;height:${(H - 1350) / 2 + 2}px;background:${p.light ? '#F7F3EA' : '#0b1f16'}}` : ''}`}
.sh{position:absolute;inset:0;background:${{
    top: `linear-gradient(180deg,#0b1f16f2 0,#0b1f16cc ${T ? 30 : 26}%,transparent ${T ? 48 : 46}%,transparent 62%,#0b1f16cc 100%)`,
    bottom: `linear-gradient(180deg,transparent 0,transparent ${T ? 50 : 52}%,#0b1f16e6 ${T ? 64 : 68}%,#0b1f16 100%)`,
    both: `linear-gradient(180deg,#0b1f16ee 0,#0b1f16aa 34%,transparent 52%,transparent 60%,#0b1f16e6 100%)`,
    none: 'transparent' }[p.dark]}}
.logo{position:absolute;top:${top + 50}px;left:60px;height:46px;${p.light ? '' : 'filter:brightness(0) invert(1)'}}
h1{position:absolute;left:60px;right:60px;top:${top + 118}px;font-family:Capra;font-weight:400;font-size:${T ? 70 : 60}px;line-height:1.06;letter-spacing:-.005em;${p.hc ? 'text-align:center;' : ''}${p.light ? '' : 'text-shadow:0 4px 18px #0007'}}
h1 em{font-style:normal;color:${p.light ? C.green : C.lime}}
.sub{position:absolute;left:60px;right:${p.hc ? 60 : 200}px;font-size:29px;font-weight:600;line-height:1.3;${p.hc ? 'text-align:center;' : ''}}
.prod{position:absolute;filter:drop-shadow(0 26px 30px #000a)}
${p.light ? `h1{left:110px;right:110px;background:#F7F3EAf2;border-radius:26px;padding:20px 26px 22px;box-shadow:0 10px 30px #0001}
.sub{left:110px!important;right:110px!important;background:#F7F3EAf2;border-radius:16px;padding:10px 18px;font-size:23px!important}` : ''}
.box{position:absolute;bottom:${top + 116}px;width:470px}
.box p.b{font-size:28px;font-weight:700;line-height:1.3;margin-bottom:14px}
.box p.b b{color:${p.light ? C.green : C.lime}}
.price{font-weight:800;font-size:28px;margin-bottom:16px}
.price small{display:block;font-weight:600;font-size:19px;opacity:.85;margin-top:3px}
.pill{display:inline-flex;align-items:center;gap:10px;background:${C.green};color:#fff;font-weight:800;font-size:27px;padding:16px 28px;border-radius:999px;box-shadow:0 10px 24px #0005}
.ctac{position:absolute;left:0;right:0;bottom:${top + (p.disc ? 70 : 56)}px;text-align:center}
.ctac .price{margin-bottom:12px}
.disc{position:absolute;left:60px;right:60px;bottom:${top + 22}px;font-size:16px;opacity:.75;font-weight:500}
.sig{position:absolute;display:flex;align-items:center;gap:10px;background:#fffffff0;color:${C.ink};font-weight:800;font-size:25px;padding:13px 20px;border-radius:14px;box-shadow:0 10px 24px #0006}
.sig i{width:14px;height:14px;border-radius:50%;background:${C.red};flex:0 0 14px;box-shadow:0 0 0 5px ${C.red}33}
.lab{position:absolute;top:${top + 300}px;width:50%;text-align:center}
.lab span{display:inline-block;font-weight:900;font-size:26px;letter-spacing:2px;text-transform:uppercase;padding:10px 22px;border-radius:999px}
.lab.l{left:0}.lab.l span{background:#ffffffe0;color:#5b5b5b}.lab.r{right:0}.lab.r span{background:${C.green};color:#fff}
.lst{position:absolute;top:${top + 880}px;width:300px;font-weight:700;font-size:25px;line-height:1.7}
.lst.l{left:60px}.lst.r{right:60px;text-align:right}
.lst div:before{display:inline-block;width:30px;font-weight:900}
.lst.l div:before{content:'✕';color:#ff8a6b}.lst.r div:before{content:'✓';color:${C.lime}}
.chart{position:absolute;left:60px;right:60px;top:${top + 330}px;background:#ffffff12;border:1px solid #ffffff30;border-radius:22px;padding:26px 28px}
.chart .row{display:flex;gap:10px}.chart .ph{flex:1;border-radius:14px;padding:18px 18px;font-weight:700;font-size:22px;line-height:1.3}
.chart .ph b{display:block;font-family:Capra;font-weight:400;font-size:30px;margin-bottom:4px}
.chart .p1{background:#ffffff1f}.chart .p2{background:${C.green}}
.chart .ax{display:flex;justify-content:space-between;margin-top:14px;font-size:19px;font-weight:700;opacity:.85}
.chart .yl{margin-top:22px;font-weight:800;font-size:21px}.chart .yr{margin-top:10px;display:flex;gap:6px}.chart .yr span{flex:1;text-align:center;padding:10px 0;border-radius:8px;font-weight:800;font-size:16px;background:#ffffff14}
.chart .yr span.on{background:${C.lime};color:${C.deep}}
.leg{position:absolute;left:80px;right:80px;bottom:${top + 270}px;text-align:center;font-size:22px;font-weight:700;line-height:1.5;color:#fff;text-shadow:0 2px 10px #000c}
.stats{position:absolute;left:0;right:0;top:${top + 300}px;display:flex;justify-content:center;gap:22px}
.stats div{background:#fff;border-radius:20px;padding:16px 30px;text-align:center;box-shadow:0 8px 20px #0001}
.stats b{display:block;font-family:Capra;font-weight:400;font-size:54px;line-height:1;color:${C.green}}
.stats span{font-weight:800;font-size:20px;text-transform:uppercase;letter-spacing:1px;color:${C.deep}}
`;

const prodCss = p => {
  const w = p.pw, b = top + 80;
  return { bl: `width:${w}px;left:30px;bottom:${b}px`, br: `width:${w}px;right:20px;bottom:${b}px`,
    bc: `width:${w}px;left:50%;transform:translateX(-50%);bottom:${top + (p.ctaC ? (p.note ? 200 : 140) : 90)}px`,
    cc: `width:${w}px;left:50%;transform:translateX(-50%);top:${top + 330}px` }[p.pos];
};

const html = p => {
  let s = `<img class="bg" src="${u('cenas/' + p.bg + '.png')}">${T && p.fit !== 'intest' ? '<div class="ext"></div><div class="ext2"></div>' : ''}<div class="sh"></div>`;
  s += `<img class="logo" src="${u('fotos/logo.png')}">`;
  const hTop = p.htop ? top + p.htop : p.hpos === 'mid' ? top + 640 : p.hpos === 'mid2' ? top + 760 : null;
  const hc = p.hcenter || p.hpos ? ';text-align:center' : '';
  s += `<h1${hTop ? ` style="top:${hTop}px;font-size:${T ? 60 : 54}px${hc}"` : ''}>${p.h}</h1>`;
  const lines = (p.h.match(/<br>/g) || []).length + 1;
  const subTop = (hTop || top + 118) + lines * (hTop ? 60 : T ? 76 : 64) + (p.light ? 60 : 22);
  if (p.sub) s += `<p class="sub" style="top:${subTop}px${hTop && (p.hc || p.hpos) ? ';text-align:center;right:60px' : ''}${p.subw ? ';right:auto;width:' + p.subw + 'px;font-size:25px' : ''}">${p.sub}</p>`;
  if (p.split) s += `<div class="lab l"><span>${p.split[0]}</span></div><div class="lab r"><span>${p.split[1]}</span></div>`;
  if (p.lists) s += p.lists.map((l, i) => `<div class="lst ${i ? 'r' : 'l'}">${l.map(x => `<div>${x}</div>`).join('')}</div>`).join('');
  if (p.tags) s += p.tags.map(([t, side, y]) => `<div class="sig" style="${side === 'l' ? 'left' : 'right'}:40px;top:${top + y}px"><i></i>${t}</div>`).join('');
  if (p.chart) s += `<div class="chart"><div class="row"><div class="ph p1"><b>Fase 1 · 15 dias</b>Prepara o fígado</div><div class="ph p2"><b>Fase 2 · 15 dias</b>Começa na lua nova 🌙</div></div>
<div class="ax"><span>Dia 1</span><span>Dia 15</span><span>Dia 30</span></div>
<p class="yl">Repita de 1 a 4 vezes por ano</p><div class="yr">${'jan fev mar abr mai jun jul ago set out nov dez'.split(' ').map((m, i) => `<span${i % 3 === 0 ? ' class="on"' : ''}>${m}</span>`).join('')}</div></div>`;
  if (p.stats) s += `<div class="stats"${p.stTop ? ` style="top:${top + p.stTop}px"` : ''}>${p.stats.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}</div>`;
  if (p.leg) s += `<p class="leg">${p.leg}</p>`;
  s += `<img class="prod" style="${prodCss(p)}" src="${u(P[p.prod])}">`;
  const priceH = p.note ? `<p class="price">${p.note.replace(' · ', '<small>')}</small></p>` : '';
  if (p.ctaC) s += `<div class="ctac">${priceH}<span class="pill">${p.cta} →</span></div>`;
  else s += `<div class="box" style="${p.box === 'l' ? 'left:60px' : 'right:60px;text-align:right'}${p.boxb ? ';bottom:' + (top + p.boxb) + 'px' : ''}">${p.b ? `<p class="b">${p.b}</p>` : ''}${priceH}<span class="pill">${p.cta} →</span></div>`;
  if (p.disc) s += `<p class="disc">${DISC}</p>`;
  return s;
};

(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: W, height: H } });
  const only = process.argv[3];
  for (const p of pecas) {
    if (only && !only.split(',').includes(p.n)) continue;
    const hf = path.join(OUT, '_tmp.html');
    fs.writeFileSync(hf, `<!doctype html><html><head><meta charset="utf-8"><style>${css(p)}</style></head><body>${html(p)}</body></html>`);
    await pg.goto('file://' + hf, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(OUT, `vf-perpetuo-s1-${p.n}-${p.slug}-${FMT}.png`) });
    console.log('ok', p.n, p.slug);
  }
  fs.rmSync(path.join(OUT, '_tmp.html'), { force: true });
  await b.close();
})();
