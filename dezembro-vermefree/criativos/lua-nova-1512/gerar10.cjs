// Semana da Lua Nova (15 a 21/12) · 10 estáticos de venda (4:5, 1080x1350).
// Mesmo sistema visual do Dia D (céu noturno, verde da marca, oferta em vermelho), com LUA NOVA
// (disco escuro com fio de luz na borda). Preço só parcelado. Copy da ficha (10% OFF em todo o site,
// frete grátis acima de R$ 299, manual em PDF acima de R$ 500) e frases já usadas no site/perpétuo. Sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar10.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-4x5'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');

const top = (tag = 'Lua Nova · 15 a 21/12', y = 48) =>
  `<div class="top" style="top:${y}px"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">${tag}</span></div>`;
const moon = (size, cls = '') => `<div class="moon ${cls}" style="width:${size}px;height:${size}px"></div>`;
const chips = l => `<div class="chips">${l.map(c => `<span>${c}</span>`).join('')}</div>`;
const cta = (t = 'Aproveitar 10% OFF') => `<div class="cta">${t} →</div>`;
const FINE = 'Oferta válida de 15/12 00h a 21/12 23h59 (Brasília). Frete grátis acima de R$ 299. Manual em PDF nos pedidos acima de R$ 500.';
const foot = (extra) => `<div class="foot"><span>vermefree.com.br · só no site</span><small>${extra ? extra + ' ' : ''}${FINE}</small></div>`;
const prod = (f, st) => `<img class="prod" src="${u('fotos/' + f)}" style="${st}">`;

const pecas = [
  { slug: '01-intestino-sinais', html: `${top()}
    <div class="c" style="top:150px"><p class="kick">Semana da Lua Nova · 10% OFF</p>
      <h1 style="font-size:96px">Eles moram no intestino.<br><em>E dão sinais.</em></h1></div>
    <div class="sinais" style="top:560px"><span>Barriga inchada</span><span>Gases</span><span>Cansaço sem explicação</span><span>Vontade de doce</span><span>Intestino desregulado</span></div>
    ${prod('vf-pv2-adulto.png', 'top:720px;width:300px;left:390px')}
    <div class="c" style="top:1040px"><p class="line">Cuide de dentro com <b>10% OFF em todo o site</b>, de 15 a 21/12</p>${cta()}</div>
    ${foot('Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.')}` },
  { slug: '02-dor-adulto', html: `${top()}
    <div class="c" style="top:150px"><h1 style="font-size:74px">Barriga inchada, gases,<br><em>cansaço sem explicação?</em></h1>
      <p class="sub">Protocolo natural de <b>30 dias</b> com <b>7 plantas</b> e apoio ao fígado. O app avisa cada dose.</p></div>
    <div class="glow" style="top:590px"></div>
    ${prod('vf-pv2-adulto.png', 'top:590px;width:400px;left:340px')}
    <span class="badge" style="top:620px;left:720px">−10%</span>
    <div class="c" style="top:1000px"><p class="price"><small>3x de</small> R$ 104,10 <small>sem juros</small></p>${cta()}</div>
    ${foot('Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.')}` },
  { slug: '03-adulto-3x', html: `${top()}
    <div class="c" style="top:150px"><p class="kick">Protocolo Adulto · 30 dias</p>
      <h1 style="font-size:84px">Cuide de dentro<br><em>com 10% OFF.</em></h1></div>
    <div class="glow" style="top:470px"></div>
    ${prod('vf-pv2-adulto.png', 'top:420px;width:560px;left:260px')}
    <span class="badge" style="top:500px;left:700px">−10%</span>
    <div class="c" style="top:935px"><p class="price"><small>3x de</small> R$ 104,10 <small>sem juros</small></p>
      ${chips(['🚚 Já passa de R$ 299: frete grátis'])}${cta()}</div>
    ${foot()}` },
  { slug: '04-kids', html: `${top()}
    <div class="c" style="top:150px"><p class="kick">VermeFree Kids</p>
      <h1 style="font-size:80px">Plantas em dose de criança,<br><em>com 10% OFF.</em></h1>
      <p class="sub">Sem açúcar, no suco, 3x ao dia.</p></div>
    <div class="glow" style="top:540px"></div>
    ${prod('vf-pv2-kids-2a4.png', 'top:470px;width:470px;left:90px')}
    ${prod('vf-pv2-kids-5a9.png', 'top:470px;width:470px;left:520px')}
    <div class="c" style="top:975px"><div class="duo"><p><small>Kids 2 a 4 anos</small><b>3x R$ 81,00</b></p><p><small>Kids 5 a 9 anos</small><b>3x R$ 116,70</b></p></div>
      ${cta('Conhecer o Kids')}</div>
    ${foot()}` },
  { slug: '05-familia', html: `${top()}
    <div class="c" style="top:150px"><h1 style="font-size:80px">Vermes e parasitas<br><em>não escolhem idade.</em></h1>
      <p class="sub">Kit Família: 2 protocolos Adulto + 2 Kids, a casa toda cuidada num pedido só.</p></div>
    <div class="glow" style="top:520px"></div>
    ${prod('vf-pv2-kit-familia.png', 'top:430px;width:640px;left:220px')}
    <span class="badge" style="top:470px;left:780px">−10%</span>
    <div class="c" style="top:950px"><p class="price" style="font-size:76px"><small>Kit Família em 3x de</small> R$ 345,00</p>
      ${chips(['🚚 Frete grátis', '📘 Manual da desparasitação de brinde'])}${cta()}</div>
    ${foot()}` },
  { slug: '06-frete', html: `${top()}
    <div class="c" style="top:160px"><p class="kick">Semana da Lua Nova</p>
      <h1 style="font-size:96px"><em>Frete grátis</em><br>acima de R$ 299.</h1>
      <p class="sub">O Protocolo Adulto sozinho já passa: <b class="r">3x R$ 104,10</b> e o frete fica por nossa conta.</p></div>
    <div class="truck">🚚</div>
    ${prod('vf-pv2-adulto.png', 'top:640px;width:400px;left:560px')}
    <div class="c" style="top:1080px">${cta('Aproveitar 10% OFF + frete')}</div>
    ${foot()}` },
  { slug: '07-manual-brinde', html: `${top()}
    <div class="c" style="top:150px"><p class="kick">Brinde da Semana da Lua Nova</p>
      <h1 style="font-size:72px">Acima de R$ 500, o<br><em>manual da desparasitação</em><br>vai junto.</h1></div>
    <div class="doc" style="top:520px;height:430px;padding:36px 40px"><div class="dtop">PDF</div><div class="dleaf">🌿</div><b>Manual da<br>desparasitação</b><small>VermeFree</small></div>
    <span class="rib" style="top:500px;left:560px">🎁 Brinde</span>
    ${prod('vf-pv2-kit-familia.png', 'top:600px;width:360px;left:660px')}
    <div class="c" style="top:1030px"><p class="line">Kit Família em <b>3x R$ 345,00</b> · 10% OFF em tudo</p>${cta()}</div>
    ${foot('Manual digital (PDF), enviado depois da compra.')}` },
  { slug: '08-plantas', html: `${top()}
    <div class="c" style="top:150px"><p class="kick">O que tem dentro</p><h1 style="font-size:96px">7 plantas.<br><em>Nada escondido.</em></h1></div>
    <div class="sinais" style="top:470px">${['Nogueira Negra','Cravo','Erva-Santa-Maria','Absinto','Berberis','Orégano','Cardo Mariano'].map(x=>'<span style="border-color:#c0de9699;background:#c0de961a">🌿 '+x+'</span>').join('')}</div>
    ${prod('vf-pv2-adulto.png', 'top:680px;width:330px;left:375px')}
    <div class="c" style="top:1030px"><p class="line">Protocolo Adulto em <b>3x R$ 104,10</b> · 10% OFF até 21/12</p>${cta()}</div>
    ${foot()}` },
  { slug: '09-kids-sinais', html: `${top()}
    <div class="c" style="top:150px"><h1 style="font-size:84px">Sono agitado.<br>Coceira à noite.<br><em>Ranger de dentes?</em></h1>
      <p class="sub">Podem ser sinais de verme em criança. <b>VermeFree Kids:</b> plantas em dose de criança, sem açúcar.</p></div>
    ${prod('vf-pv2-kids-5a9.png', 'top:640px;width:380px;left:350px')}
    <div class="c" style="top:990px"><div class="duo"><p><small>Kids 2 a 4 anos</small><b>3x R$ 81,00</b></p><p><small>Kids 5 a 9 anos</small><b>3x R$ 116,70</b></p></div>${cta('Conhecer o Kids')}</div>
    ${foot('Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.')}` },
  { slug: '10-ultimo-dia', html: `<div class="urg">⏰ Último dia · Semana da Lua Nova</div>${top('Segunda 21/12', 110)}
    <div class="c" style="top:250px"><h1 style="font-size:104px">Acaba hoje<br><em>à meia-noite.</em></h1></div>
    <div class="mw" style="top:590px">${moon(380, 'red')}</div>
    <div class="c" style="top:1015px"><p class="line">Últimas horas de <b>10% OFF em todo o site</b> + <b>frete grátis</b> acima de R$ 299</p>${cta('Aproveitar agora')}</div>
    ${foot()}` },
];

const css = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#f6f5ec;background:radial-gradient(ellipse 70% 55% at 50% 45%,#0f2c22 0,#061510 60%,#030a07 100%)}
body:before{content:'';position:absolute;inset:0;background-image:radial-gradient(2px 2px at 12% 22%,#fff9,transparent),radial-gradient(2px 2px at 33% 78%,#fff6,transparent),radial-gradient(3px 3px at 58% 14%,#fffa,transparent),radial-gradient(2px 2px at 82% 66%,#fff7,transparent),radial-gradient(2px 2px at 91% 18%,#fff8,transparent),radial-gradient(2px 2px at 6% 60%,#fff6,transparent),radial-gradient(2px 2px at 70% 40%,#fff5,transparent),radial-gradient(2px 2px at 22% 92%,#fff6,transparent),radial-gradient(2px 2px at 45% 55%,#fff4,transparent)}
.top{position:absolute;left:56px;right:56px;display:flex;justify-content:space-between;align-items:center}
.logo{height:62px;background:#fff;border-radius:14px;padding:8px 14px}
.tag{background:#ff2b3a;color:#fff;font-weight:900;font-size:26px;letter-spacing:1px;text-transform:uppercase;padding:12px 20px;border-radius:12px;box-shadow:0 0 0 6px #ff2b3a33}
.c{position:absolute;left:60px;right:60px;text-align:center}
.kick{font-weight:800;font-size:30px;letter-spacing:4px;text-transform:uppercase;color:#c0de96;margin-bottom:18px}
h1{font-family:Capra,Georgia,serif;font-weight:400;font-size:104px;line-height:1.03;color:#f6f5ec}
h1 em,.r{font-style:normal;color:#ff2b3a;text-shadow:0 0 40px #ff2b3a55}
.sub{margin:22px auto 0;max-width:900px;font-size:36px;line-height:1.3;color:#d6dfd9}
.sub b{font-weight:900}
.mw{position:absolute;left:0;right:0;display:flex;justify-content:center}
.moon{position:relative;border-radius:50%;background:radial-gradient(circle at 62% 40%,#16352a 0,#0a1d15 55%,#050f0b 100%);box-shadow:inset -14px 8px 0 -6px #c0de96cc,inset -26px 14px 40px -10px #c0de9655,0 0 90px #5ebc4333,0 0 220px #5ebc4318}
.moon:after{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 30% 64%,#ffffff08 0 8%,transparent 9%),radial-gradient(circle at 58% 30%,#ffffff06 0 6%,transparent 7%)}
.moon.off{opacity:.45;box-shadow:inset -6px 4px 0 -3px #c0de9688,0 0 30px #5ebc4318}
.moon.on{box-shadow:inset -10px 6px 0 -4px #ff8a92,inset -20px 10px 30px -10px #ff2b3a88,0 0 60px #ff2b3a55}
.moon.red{box-shadow:inset -14px 8px 0 -6px #ff8a92,inset -26px 14px 40px -10px #ff2b3a77,0 0 100px #ff2b3a44,0 0 220px #ff2b3a22}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:26px}
.chips span{font-size:27px;font-weight:700;padding:12px 20px;border-radius:40px;background:#ffffff10;border:1.5px solid #ff2b3a88;color:#fff}
.cta{display:inline-block;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:38px;padding:24px 56px;border-radius:70px;box-shadow:0 0 0 8px #5ebc4326,0 20px 50px #5ebc4355}
.foot{position:absolute;left:36px;right:36px;bottom:24px;text-align:center}
.foot span{display:block;font-size:24px;font-weight:700;color:#c0de96;margin-bottom:6px}
.foot small{display:block;font-size:16.5px;line-height:1.3;color:#7f9187}
.glow{position:absolute;left:190px;width:700px;height:460px;border-radius:50%;background:radial-gradient(ellipse,#5ebc4340 0,transparent 70%)}
.prod{position:absolute;filter:drop-shadow(0 30px 40px #000a)}
.badge{position:absolute;width:150px;height:150px;border-radius:50%;background:#ff2b3a;color:#fff;font-weight:900;font-size:46px;display:grid;place-items:center;transform:rotate(-12deg);box-shadow:0 0 0 10px #ff2b3a33,0 20px 40px #0008}
.price{font-weight:900;font-size:84px;color:#ff2b3a;letter-spacing:-2px;margin-bottom:22px;text-shadow:0 0 40px #ff2b3a44}
.price small{font-size:34px;letter-spacing:0;color:#ff8a92;font-weight:800}
.duo{display:flex;justify-content:center;gap:22px;margin-bottom:26px}
.duo p{background:#ffffff0c;border:1.5px solid #ff2b3a77;border-radius:22px;padding:14px 26px;min-width:380px}
.duo small{display:block;font-size:24px;color:#c0de96;font-weight:700}
.duo b{display:block;font-size:48px;color:#ff2b3a;font-weight:900;letter-spacing:-1px}
.line{font-size:34px;color:#d6dfd9;margin-bottom:26px}
.line b{color:#ff5a66;font-weight:900}
.truck{position:absolute;left:150px;top:660px;font-size:250px;filter:drop-shadow(0 20px 40px #000a)}
.doc{position:absolute;left:180px;width:420px;height:520px;border-radius:24px;background:linear-gradient(160deg,#f6f5ec,#e3ecd9);color:#153c2c;transform:rotate(-4deg);box-shadow:0 30px 70px #000b,0 0 0 12px #ff2b3a44;padding:50px 40px;text-align:center}
.doc .dtop{position:absolute;top:24px;right:24px;background:#ff2b3a;color:#fff;font-weight:900;font-size:22px;padding:6px 14px;border-radius:8px}
.doc .dleaf{font-size:110px;margin:20px 0 14px}
.doc b{display:block;font-family:Capra,Georgia,serif;font-weight:400;font-size:46px;line-height:1.05}
.doc small{display:block;margin-top:18px;font-weight:800;font-size:22px;letter-spacing:3px;text-transform:uppercase;color:#3c9a2a}
.rib{position:absolute;background:#ff2b3a;color:#fff;font-weight:900;font-size:38px;padding:14px 28px;border-radius:14px;transform:rotate(8deg);box-shadow:0 14px 30px #0008;z-index:2}
.ano{position:absolute;left:80px;right:80px;display:flex;justify-content:space-between}
.ano>div{display:flex;flex-direction:column;align-items:center;gap:18px}
.ano span{font-size:30px;font-weight:800;color:#9fb6a8;text-transform:uppercase;letter-spacing:2px}
.ano span.on{color:#ff2b3a}
.sinais{position:absolute;left:60px;right:60px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px}.sinais span{font-size:30px;font-weight:800;padding:12px 22px;border-radius:40px;background:#ff2b3a1f;border:2px solid #ff2b3a99;color:#fff}
.urg{position:absolute;left:0;right:0;top:0;height:84px;display:grid;place-items:center;background:linear-gradient(90deg,#c80f1c,#ff2b3a,#c80f1c);color:#fff;font-weight:900;font-size:32px;letter-spacing:2px;text-transform:uppercase}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${pc.html}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, `vf-luanova-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
})();
