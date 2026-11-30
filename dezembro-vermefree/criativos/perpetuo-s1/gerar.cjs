// Perpétuo VermeFree · semana 1 · conceito "Por dentro" (30/11)
// Dor (sinais dos vermes) + benefício do produto. Cena gerada no Higgsfield SEM produto; produto = PNG real do site por cima.
// Copy só do que o site já diz (sinais da seção "Toque nos sinais", PDP). Preço só em 3x igual ao site.
// Uso: NODE_PATH=$(npm root -g) node gerar.cjs [4x5|9x16]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, FMT = process.argv[2] || '4x5';
const W = 1080, H = FMT === '9x16' ? 1920 : 1350, T = H > 1500;
const OUT = path.join(B, 'png-' + FMT); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const C = { deep: '#153C2C', green: '#5EBC43', lime: '#C0DE96', cream: '#F7F3EA', ink: '#1D2A22' };

const base = `
@font-face{font-family:Capra;src:url(${u('fontes/caprasimo.woff2')})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{font-family:Inter,sans-serif;position:relative;color:#fff;background:${C.deep}}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.logo{position:absolute;top:${T ? 230 : 50}px;left:60px;height:46px;filter:brightness(0) invert(1)}
.logo b{color:${C.green};font-weight:400}
h1{font-family:Capra;font-weight:400;letter-spacing:-.01em;line-height:1.02}
h1 em{font-style:normal;color:${C.lime}}
.pill{display:inline-flex;align-items:center;gap:10px;background:${C.green};color:#fff;font-weight:800;font-size:27px;padding:16px 28px;border-radius:999px;box-shadow:0 10px 24px #0005}
.price{font-weight:800;font-size:28px}
.price small{font-weight:600;font-size:20px;opacity:.85;display:block;margin-top:2px}
.disc{position:absolute;left:60px;right:60px;bottom:${T ? 210 : 26}px;font-size:16px;opacity:.7;font-weight:500}
.prod{position:absolute;filter:drop-shadow(0 26px 30px #000a)}
`;

const pecas = [
  { // 1 · intestino + sinais (infográfico)
    slug: '01-intestino-sinais', bg: 'cenas/c1-intestino.png', prod: 'fotos/vf-pv2-adulto.png',
    css: `
.bg{transform:translateY(${T ? 330 : 150}px) scale(.84);transform-origin:50% 0;-webkit-mask-image:radial-gradient(ellipse 60% 55% at 50% 38%,#000 55%,transparent 100%)}
body{background:radial-gradient(ellipse 70% 55% at 50% 45%,#1d5a3e,#092e1d 80%)}
h1{position:absolute;left:60px;right:60px;top:${T ? 300 : 118}px;font-size:${T ? 78 : 64}px;text-align:center;text-shadow:0 4px 20px #0008}
.sig{position:absolute;display:flex;align-items:center;gap:10px;background:#fffffff0;color:${C.ink};font-weight:800;font-size:25px;padding:13px 20px;border-radius:14px;box-shadow:0 10px 24px #0006}
.sig i{width:14px;height:14px;border-radius:50%;background:#E4572E;flex:0 0 14px;box-shadow:0 0 0 5px #E4572E33}
.s1{left:40px;top:${T ? 640 : 380}px}.s2{right:40px;top:${T ? 760 : 480}px}.s3{left:40px;top:${T ? 900 : 600}px}.s4{right:40px;top:${T ? 1010 : 700}px}
.prod{width:${T ? 600 : 520}px;left:30px;bottom:${T ? 300 : 70}px}
.box{position:absolute;right:60px;bottom:${T ? 360 : 120}px;width:430px;text-align:right}
.box p.b{font-size:30px;font-weight:700;line-height:1.25;margin-bottom:18px}
.box p.b b{color:${C.lime}}
.box .price{margin-bottom:18px}`,
    html: `<h1>Eles moram no intestino.<br><em>E dão sinais.</em></h1>
<div class="sig s1"><i></i>Barriga inchada e gases</div>
<div class="sig s2"><i></i>Cansaço sem explicação</div>
<div class="sig s3"><i></i>Vontade de doce fora do normal</div>
<div class="sig s4"><i></i>Intestino desregulado</div>
<div class="box"><p class="b">Protocolo natural de <b>30 dias</b>, no ritmo da lua nova.</p>
<p class="price">3x R$ 115,67 sem juros</p><span class="pill">Conheça o protocolo →</span></div>`,
  },
  { // 2 · quarto da criança (Kids)
    slug: '02-kids-noite', bg: 'cenas/c2-quarto.png', prod: 'fotos/vf-pv2-kids-5a9.png',
    css: `
.bg{object-position:40% 50%}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0b1a14ee 0,#0b1a14aa 34%,transparent 55%,transparent 66%,#0b1a14dd 100%)}
.q{position:absolute;left:60px;right:60px;top:${T ? 320 : 130}px}
.q span{display:inline-block;font-family:Capra;font-size:${T ? 66 : 56}px;line-height:1.12}
.q span:nth-child(2){color:${C.lime}}
.q p{margin-top:20px;font-size:30px;font-weight:600;opacity:.95}
.prod{width:${T ? 560 : 500}px;right:10px;bottom:${T ? 300 : 120}px}
.box{position:absolute;left:60px;bottom:${T ? 360 : 110}px;width:520px}
.box p.b{font-size:28px;font-weight:700;line-height:1.3;margin-bottom:16px}
.box p.b b{color:${C.lime}}
.box .price{margin-bottom:18px}`,
    html: `<div class="sh"></div>
<div class="q"><span>Sono agitado.</span><br><span>Coceira à noite.</span><br><span>Ranger de dentes.</span>
<p>Podem ser sinais de verme em criança.</p></div>
<div class="box"><p class="b">VermeFree Kids: <b>plantas em dose de criança</b>, sem açúcar, por 30 dias.</p>
<p class="price">3x R$ 129,67 sem juros<small>Kids 5 a 9 anos · também para 2 a 4 anos</small></p>
<span class="pill">Conheça o Kids →</span></div>`,
  },
  { // 3 · alimentos (Kit Família, sem preço)
    slug: '03-rotina-familia', bg: 'cenas/c3-alimentos.png', prod: 'fotos/vf-pv2-kit-familia.png',
    css: `
.top{position:absolute;left:0;right:0;top:0;height:${T ? 760 : 470}px;background:linear-gradient(180deg,${C.deep} 72%,${C.deep}00)}
h1{position:absolute;left:60px;right:60px;top:${T ? 310 : 118}px;font-size:${T ? 70 : 58}px}
.sub{position:absolute;left:60px;right:60px;top:${T ? 560 : 330}px;font-size:28px;font-weight:600;line-height:1.3;opacity:.95}
.prod{width:${T ? 820 : 720}px;left:50%;transform:translateX(-50%);bottom:${T ? 330 : 120}px}
.cta{position:absolute;left:0;right:0;bottom:${T ? 270 : 66}px;text-align:center}
.disc{display:none}`,
    html: `<div class="top"></div>
<h1>Verdura, água, terra, pet.<br><em>Parasita chega pela rotina.</em></h1>
<p class="sub">Por isso muita família faz a desparasitação de 1 a 4 vezes por ano. Um protocolo natural para cada idade da casa.</p>
<div class="cta"><span class="pill">Protocolos para a casa toda →</span></div>`,
  },
];

(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const k of pecas) {
    const doc = `<!doctype html><html><head><meta charset="utf-8"><style>${base}${k.css}</style></head><body>
<img class="bg" src="${u(k.bg)}">${k.html}
<img class="prod" src="${u(k.prod)}">
<img class="logo" src="${u('fotos/logo.png')}">
<p class="disc">Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.</p>
</body></html>`;
    const hf = path.join(OUT, k.slug + '.html'); fs.writeFileSync(hf, doc); await p.goto('file://' + hf, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(OUT, k.slug + '.png') });
    console.log('ok', k.slug);
  }
  await b.close();
})();
