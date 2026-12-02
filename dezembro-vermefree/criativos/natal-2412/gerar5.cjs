// Natal Relâmpago 24–25/12 · 5 estáticos de venda (4:5, 1080x1350). Copiado do Dia D (02/12): fundo preto,
// verde da marca, oferta em vermelho, copy com foco em dor e benefício (Pedro). Preço só parcelado (regra do Pedro). Copy da ficha, sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar5.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-4x5'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');

const moon = (size, shadow, txt, fs) => `
<div class="moon" style="width:${size}px;height:${size}px">
  <div class="sombra" style="left:${shadow}%"></div>
  ${txt ? `<div class="mn" style="font-size:${fs}px">${txt}</div>` : ''}
</div>`;

const chips = l => `<div class="chips">${l.map(c => `<span>${c}</span>`).join('')}</div>`;
const cta = (t = 'Garantir meu desconto') => `<div class="cta">${t} →</div>`;
const foot = (fine) => `<div class="foot"><span>vermefree.com.br · só no site</span>${fine ? `<small>${fine}</small>` : ''}</div>`;
const FINE = 'Oferta válida de 24/12 00h a 25/12 23h59 (Brasília). Brinde: 1 óleo de alho por pedido, nos 100 primeiros pedidos pagos.';

const pecas = [
  { slug: '01-abertura-48h', html: `
    <div class="top"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">Natal Relâmpago · 24 e 25/12</span></div>
    <div class="c" style="top:150px">
      <p class="kick">Só 48 horas</p>
      <h1 style="font-size:86px">Comece o ano leve:<br><em>12% OFF em tudo.</em></h1>
    </div>
    <div class="mw" style="top:465px">${moon(450, -78, '48h', 150)}</div>
    <div class="c" style="top:960px">${chips(['🚚 Frete grátis sem mínimo', '💳 3x sem juros', '🧄 Óleo de alho nos 100 primeiros'])}${cta()}</div>
    ${foot(FINE)}` },
  { slug: '02-adulto-3x', html: `
    <div class="top"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">Natal Relâmpago · 24 e 25/12</span></div>
    <div class="c" style="top:150px">
      <p class="kick">Protocolo Adulto · 30 dias · 7 plantas</p>
      <h1 style="font-size:70px">Barriga inchada, cansaço?<br><em>Cuide de dentro<br>com 12% OFF.</em></h1>
    </div>
    <div class="glow" style="top:470px"></div>
    <img class="prod" src="${u('fotos/vf-pv2-adulto.png')}" style="top:420px;width:560px;left:260px">
    <span class="badge" style="top:500px;left:700px">−12%</span>
    <div class="c" style="top:935px">
      <p class="price"><small>3x de</small> R$ 101,78 <small>sem juros</small></p>
      ${chips(['🚚 Frete grátis', '🧄 Óleo de alho nos 100 primeiros'])}${cta()}
    </div>
    ${foot(FINE)}` },
  { slug: '03-brinde-oleo', html: `
    <div class="top"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">Natal Relâmpago · 24 e 25/12</span></div>
    <div class="c" style="top:150px">
      <p class="kick">Brinde de Natal</p>
      <h1 style="font-size:72px">Os 100 primeiros pedidos<br>ganham <em>1 óleo de alho.</em></h1>
    </div>
    <div class="card" style="top:445px"><img src="${u('fotos/oleo-1.png')}"><span class="rib">🎁 Brinde</span></div>
    <div class="c" style="top:1010px">
      <p class="line">+ <b>12% OFF em tudo</b> e <b>frete grátis</b> sem mínimo</p>
      ${cta('Quero meu brinde')}
    </div>
    ${foot(FINE)}` },
  { slug: '04-familia-dor', html: `
    <div class="top"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">Natal Relâmpago · 24 e 25/12</span></div>
    <div class="c" style="top:150px">
      <h1 style="font-size:80px">Vermes e parasitas<br>não escolhem idade.</h1>
      <p class="sub">Cuide da casa toda neste Natal, <b class="r">com 12% OFF.</b></p>
    </div>
    <div class="glow" style="top:520px"></div>
    <img class="prod" src="${u('fotos/vf-pv2-kit-familia.png')}" style="top:440px;width:600px;left:80px">
    <img class="prod" src="${u('fotos/vf-pv2-kids-2a4.png')}" style="top:560px;width:400px;left:610px">
    <div class="c" style="top:975px">
      <div class="duo"><p><small>Kit Família</small><b>3x R$ 337,33</b></p><p><small>Kids a partir de</small><b>3x R$ 79,20</b></p></div>
      ${cta()}
    </div>
    ${foot(FINE)}` },
  { slug: '05-ultima-chance', urg: 1, html: `
    <div class="urg">⏰ Última chance · Natal Relâmpago</div>
    <div class="top" style="top:110px"><img class="logo" src="${u('fotos/logo.png')}"><span class="tag">Sexta 25/12</span></div>
    <div class="c" style="top:250px">
      <h1 style="font-size:104px">Acaba hoje<br><em>à meia-noite.</em></h1>
    </div>
    <div class="mw" style="top:570px">${moon(400, -30, '', 0)}</div>
    <div class="c" style="top:1015px">
      <p class="line">Últimas horas de <b>12% OFF em tudo</b> + <b>frete grátis</b></p>
      ${cta('Aproveitar agora')}
    </div>
    ${foot('Oferta válida até 25/12 às 23h59 (Brasília). Óleo de alho de brinde enquanto durarem os 100 primeiros pedidos pagos.')}` },
];

const css = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#f6f5ec;background:radial-gradient(ellipse 70% 55% at 50% 48%,#123326 0,#07140e 62%,#040b07 100%)}
body:before{content:'';position:absolute;inset:0;background-image:radial-gradient(2px 2px at 12% 22%,#fff9,transparent),radial-gradient(2px 2px at 33% 78%,#fff6,transparent),radial-gradient(3px 3px at 58% 14%,#fffa,transparent),radial-gradient(2px 2px at 82% 66%,#fff7,transparent),radial-gradient(2px 2px at 91% 18%,#fff8,transparent),radial-gradient(2px 2px at 6% 60%,#fff6,transparent),radial-gradient(2px 2px at 70% 40%,#fff5,transparent),radial-gradient(2px 2px at 22% 92%,#fff6,transparent)}
.top{position:absolute;left:56px;right:56px;top:48px;display:flex;justify-content:space-between;align-items:center}
.logo{height:62px;background:#fff;border-radius:14px;padding:8px 14px}
.tag{background:#ff2b3a;color:#fff;font-weight:900;font-size:28px;letter-spacing:1px;text-transform:uppercase;padding:12px 22px;border-radius:12px;box-shadow:0 0 0 6px #ff2b3a33}
.c{position:absolute;left:60px;right:60px;text-align:center}
.kick{font-weight:800;font-size:30px;letter-spacing:4px;text-transform:uppercase;color:#c0de96;margin-bottom:18px}
h1{font-family:Capra,Georgia,serif;font-weight:400;font-size:96px;line-height:1.02;color:#f6f5ec}
h1 em,.r{font-style:normal;color:#ff2b3a;text-shadow:0 0 40px #ff2b3a55}
.sub{margin-top:22px;font-size:36px;color:#d6dfd9}
.sub b{font-weight:900}
.mw{position:absolute;left:0;right:0;display:flex;justify-content:center}
.moon{position:relative;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 38% 35%,#fff 0,#ececec 35%,#bdbdbd 75%,#8a8a8a 100%);box-shadow:0 0 120px #5ebc4355,0 0 260px #5ebc4322,inset -30px -40px 80px #00000055}
.moon:after{content:'';position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 18% 70%,#9a9a9a55 0 7%,transparent 8%),radial-gradient(circle at 60% 28%,#9a9a9a44 0 5%,transparent 6%),radial-gradient(circle at 72% 64%,#9a9a9a44 0 9%,transparent 10%)}
.sombra{position:absolute;top:-4%;width:108%;height:108%;border-radius:50%;background:radial-gradient(circle at 60% 50%,#07140e 0,#173e2d 55%,#2f6b3a 72%,#5ebc43 76%,transparent 77%);mix-blend-mode:multiply;filter:blur(2px)}
.mn{position:absolute;top:50%;left:50%;transform:translate(-50%,-52%);font-family:Capra,Georgia,serif;color:#fff;letter-spacing:-4px;text-shadow:0 6px 30px #000c;z-index:1}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:26px}
.chips span{font-size:27px;font-weight:700;padding:12px 20px;border-radius:40px;background:#ffffff10;border:1.5px solid #ff2b3a88;color:#fff}
.cta{display:inline-block;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:38px;padding:24px 56px;border-radius:70px;box-shadow:0 0 0 8px #5ebc4326,0 20px 50px #5ebc4355}
.foot{position:absolute;left:40px;right:40px;bottom:26px;text-align:center;color:#9fb6a8}
.foot span{display:block;font-size:24px;font-weight:700;color:#c0de96;margin-bottom:6px}
.foot small{display:block;font-size:17px;line-height:1.3;color:#7f9187}
.glow{position:absolute;left:190px;width:700px;height:460px;border-radius:50%;background:radial-gradient(ellipse,#5ebc4344 0,transparent 70%)}
.prod{position:absolute;filter:drop-shadow(0 30px 40px #000a)}
.badge{position:absolute;width:150px;height:150px;border-radius:50%;background:#ff2b3a;color:#fff;font-weight:900;font-size:46px;display:grid;place-items:center;transform:rotate(-12deg);box-shadow:0 0 0 10px #ff2b3a33,0 20px 40px #0008}
.price{font-weight:900;font-size:84px;color:#ff2b3a;letter-spacing:-2px;margin-bottom:22px;text-shadow:0 0 40px #ff2b3a44}
.price small{font-size:36px;letter-spacing:0;color:#ff8a92;font-weight:800}
.card{position:absolute;left:250px;width:580px;height:520px;border-radius:34px;overflow:visible;transform:rotate(-3deg)}
.card img{width:100%;height:100%;object-fit:cover;border-radius:34px;border:6px solid #fff;box-shadow:0 30px 70px #000b,0 0 0 14px #ff2b3a55}
.rib{position:absolute;top:-26px;right:-40px;background:#ff2b3a;color:#fff;font-weight:900;font-size:40px;padding:14px 30px;border-radius:14px;transform:rotate(8deg);box-shadow:0 14px 30px #0008}
.line{font-size:34px;color:#d6dfd9;margin-bottom:26px}
.line b{color:#ff5a66;font-weight:900}
.duo{display:flex;justify-content:center;gap:22px;margin-bottom:26px}
.duo p{background:#ffffff0c;border:1.5px solid #ff2b3a77;border-radius:22px;padding:14px 26px;min-width:380px}
.duo small{display:block;font-size:24px;color:#c0de96;font-weight:700}
.duo b{display:block;font-size:48px;color:#ff2b3a;font-weight:900;letter-spacing:-1px}
.urg{position:absolute;left:0;right:0;top:0;height:84px;display:grid;place-items:center;background:linear-gradient(90deg,#c80f1c,#ff2b3a,#c80f1c);color:#fff;font-weight:900;font-size:34px;letter-spacing:2px;text-transform:uppercase}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${pc.html}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, `vf-natal-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
})();
