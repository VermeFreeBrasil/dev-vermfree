// Natal Relâmpago 24–25/12 · refaz as peças 01–05 no estilo das referências do Pedro (02/12),
// igual aos estáticos novos do Dia D e da Lua Nova. As 06–10 (formatos DTC) continuam valendo.
// Fundos gerados no Higgsfield (ia/bg1..5.png, sem texto); texto e preço em HTML.
// Oferta da ficha: 12% OFF em tudo, frete grátis sem mínimo, óleo de alho nos 100 primeiros pedidos.
// Uso: NODE_PATH=$(npm root -g) node gerar-ref5.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-ref'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const FINE = 'Oferta válida de 24/12 00h a 25/12 23h59 (Brasília). Brinde: 1 óleo de alho por pedido, nos 100 primeiros pedidos pagos.';
const bg = n => `<img class="bg" src="${u('ia/bg' + n + '.png')}">`;
const foot2 = r => `<div class="foot2"><span>vermefree.com.br</span><span>${r}</span></div>`;
const fine = (t = FINE) => `<p class="fine w">${t}</p>`;

const pecas = [
  { slug: '01-abertura-presente', html: `${bg(1)}
    <p class="kick w" style="top:70px"><s></s>24 e 25 de dezembro<s></s></p>
    <h1 class="big w" style="top:115px;font-size:170px;line-height:1">NATAL</h1>
    <p class="script rr2" style="top:280px;font-size:120px">Relâmpago</p>
    <p class="sub w" style="top:440px;font-size:38px">Comece o ano novo leve, sem barriga inchada.</p>
    <div class="pill r" style="top:520px;font-size:38px">12% OFF em tudo · só 48h</div>
    <div class="pill g" style="top:1110px;left:560px;right:auto;margin:0;font-size:28px">🚚 Frete grátis sem mínimo</div>
    ${fine()}` },
  { slug: '02-barriga-ceia', html: `${bg(2)}<div class="shadetop"></div>
    <h1 class="big w" style="top:80px;font-size:104px;line-height:1">BARRIGA INCHADA,<br><span class="y">CANSAÇO?</span></h1>
    <p class="script rr2" style="top:300px;font-size:64px;white-space:nowrap">Cuide de dentro com 12% OFF.</p>
    <p class="sub w" style="top:420px;font-size:34px">Protocolo natural de 30 dias, 7 plantas e apoio ao fígado.</p>
    <div class="outline dkbg" style="top:1130px">NATAL RELÂMPAGO · <b>24 E 25/12</b> · FRETE GRÁTIS</div>
    ${fine()}` },
  { slug: '03-brinde-oleo', html: `${bg(3)}
    <p class="kick w" style="top:70px"><s></s>Brinde de Natal<s></s></p>
    <h1 class="big w" style="top:120px;font-size:100px;line-height:1">OS 100 PRIMEIROS<br>PEDIDOS GANHAM</h1>
    <p class="script rr2" style="top:335px;font-size:104px">1 óleo de alho</p>
    <div class="photo" style="left:200px;top:640px;width:400px;height:400px;transform:rotate(-4deg)"><img src="${u('fotos/oleo-1.png')}"><span>🎁 Grátis</span></div>
    <div class="pill g" style="top:1130px;font-size:32px">+ 12% OFF em tudo e frete grátis · 24 e 25/12</div>
    ${fine()}` },
  { slug: '04-familia-guirlanda', html: `${bg(4)}
    <h1 class="big w" style="top:70px;font-size:100px;line-height:1">CUIDE DA CASA TODA<br><span class="rr2">NESTE NATAL.</span></h1>
    <p class="sub w" style="top:300px;font-size:36px">Vermes e parasitas não escolhem idade.</p>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:470px;left:305px;top:500px;filter:drop-shadow(0 18px 30px #000a)">
    <div class="duo" style="top:1090px"><p><small>Kit Família</small><b>3x R$ 337,33</b></p><p><small>Kids a partir de</small><b>3x R$ 79,20</b></p></div>
    ${fine()}` },
  { slug: '05-ultima-chance', html: `${bg(5)}
    <div class="urg">⏰ ÚLTIMA CHANCE · SEXTA 25/12</div>
    <h1 class="big w" style="top:150px;font-size:150px;line-height:.95">ACABA HOJE</h1>
    <p class="script rr2" style="top:300px;font-size:110px">à meia-noite.</p>
    <p class="sub w" style="top:450px;font-size:36px">Últimas horas de 12% OFF em tudo + frete grátis.</p>
    <div class="pill r" style="top:1150px;font-size:34px">Garantir com 12% OFF →</div>
    ${fine()}` },
];

const css = `
@font-face{font-family:Cap;src:url(${FONT})}
*{box-sizing:border-box;margin:0}
body{width:${W}px;height:${H}px;position:relative;overflow:hidden;font-family:Inter,sans-serif;background:#f3f4f1}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.g{color:#1f6b2e}.r{color:#d81f2c}.y{color:#f5d35a}.w{color:#fff}.dk{color:#1e2a22}.rr2{color:#ff3b47}
.big,.kick,.sub,.script,.cap,.pill,.outline{position:absolute;left:0;right:0;text-align:center}
.big{font-family:'Inter Display',Inter;font-weight:900;letter-spacing:-2px}
.kick{font-weight:700;font-size:32px;letter-spacing:3px;text-transform:uppercase;display:flex;justify-content:center;align-items:center;gap:22px}
.kick s{display:block;width:120px;height:3px;background:currentColor}
.kick2{position:absolute;left:70px;color:#a6e36b;font-weight:800;font-size:32px;letter-spacing:3px;text-transform:uppercase}
.script{font-family:Cap;font-size:84px}
.cap{font-family:Cap;font-size:104px;line-height:1.05}
.sub{font-size:40px;font-weight:600;line-height:1.3}
.pill{width:max-content;margin:auto;padding:18px 40px;border-radius:999px;font-weight:800;font-size:36px;color:#fff;box-shadow:0 10px 26px #0003}
.pill.g{background:linear-gradient(#2c8a3c,#1a5a26)}.pill.r{background:#d81f2c}
.outline{width:max-content;margin:auto;padding:18px 36px;border:3px solid #f5d35a;border-radius:20px;color:#fff;font-size:34px;font-weight:600;letter-spacing:1px;background:#0004}
.shade{position:absolute;inset:0;background:linear-gradient(#0008,#0002 60%,#000a)}
.shadel{position:absolute;inset:0;background:linear-gradient(90deg,#000d,#0008 45%,#0000 70%)}
.whitefade{position:absolute;inset:0;background:linear-gradient(#fffffff2 0,#ffffffb0 26%,#fff0 40%,#fff0 75%,#ffffffe0 100%)}
.soft{position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,#fff,#e6eee2 70%)}
.card{position:absolute;left:60px;right:60px;bottom:0;height:200px;background:#fff;border-radius:40px 40px 0 0;text-align:center;padding-top:26px;box-shadow:0 -10px 30px #0002}
.card img{height:62px}.card p{font-size:26px;color:#1e2a22;margin-top:10px}.card small{display:block;font-size:17px;color:#666;margin:8px 40px 0}
.foot2{position:absolute;left:50px;right:50px;bottom:40px;display:flex;justify-content:space-between;color:#fff;font-size:26px;font-weight:600}
.foot2.dk{color:#1e2a22}
.half{position:absolute;top:0;bottom:0;width:540px}.half.l{left:0;background:#e3efe2}.half.rr{left:540px;background:linear-gradient(#2c8a3c,#17541f)}
.logo-tr{position:absolute;left:465px;top:24px;height:56px;background:#fff;border-radius:14px;padding:6px 12px}
.cmp-h{position:absolute;top:110px;width:480px;text-align:center;font-family:'Inter Display';font-weight:900;font-size:54px;line-height:1.05}
.org{position:absolute;top:280px;width:480px;height:440px;object-fit:contain;filter:drop-shadow(0 12px 20px #0003)}
.vs{position:absolute;left:480px;top:440px;width:120px;height:120px;border-radius:50%;background:#e8551e;color:#fff;font-weight:900;font-size:50px;display:grid;place-items:center;border:6px solid #fff}
.prod-mid{position:absolute;left:350px;top:600px;width:380px;filter:drop-shadow(0 20px 30px #0005)}
.list{position:absolute;top:900px;width:460px}
.list p{background:#fff;border-radius:999px;padding:14px 26px;margin-bottom:16px;font-size:30px;font-weight:700;color:#1e2a22;display:flex;gap:16px;align-items:center}
.list .x{color:#d81f2c;font-style:normal;font-weight:900}.list .ok{color:#2c8a3c;font-style:normal;font-weight:900}
.band{position:absolute;left:0;right:0;bottom:0;height:70px;background:#111;color:#fff;font-size:26px;display:flex;justify-content:center;align-items:center;gap:8px;white-space:pre}
.band b{color:#ff4a55}
.burst{position:absolute;width:190px;height:190px;border-radius:50%;background:#d81f2c;color:#fff;font-weight:900;font-size:56px;display:grid;place-items:center;transform:rotate(-10deg);box-shadow:0 10px 30px #d81f2c66}
.pricetag{position:absolute;background:#fff;border-radius:26px;padding:20px 30px;text-align:center;box-shadow:0 14px 34px #0003;border:4px solid #1f6b2e}
.pricetag small{display:block;font-size:24px;color:#555;font-weight:600}.pricetag b{display:block;font-size:64px;color:#d81f2c;font-weight:900;margin:4px 0}
.photo{position:absolute;left:270px;width:540px;height:500px;border-radius:36px;overflow:hidden;box-shadow:0 20px 50px #0004}
.photo img{width:100%;height:100%;object-fit:cover}.photo span{position:absolute;top:20px;right:20px;background:#d81f2c;color:#fff;font-weight:900;font-size:34px;padding:10px 24px;border-radius:999px}
.duo{position:absolute;left:90px;right:90px;display:flex;gap:30px}
.duo p{flex:1;background:#fff;border-radius:24px;padding:18px;text-align:center;box-shadow:0 10px 30px #0003}
.duo small{display:block;font-size:26px;color:#555;font-weight:600}.duo b{font-size:52px;color:#d81f2c;font-weight:900}
.fullg{position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,#36a14a,#123f19 75%)}
.logo-c{position:absolute;left:465px;top:30px;height:56px;background:#fff;border-radius:14px;padding:6px 12px}
.urg{position:absolute;left:0;right:0;top:0;height:90px;background:#d81f2c;color:#fff;font-size:36px;font-weight:900;display:grid;place-items:center;letter-spacing:1px}

.shadetop{position:absolute;inset:0;background:linear-gradient(#000e,#000a 35%,#0000 60%,#0000 80%,#000b)}
.outline.dkbg{background:#0009}
.fine{position:absolute;left:60px;right:60px;bottom:20px;text-align:center;font-size:17px;padding:8px 16px;border-radius:12px;background:#000000a0}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const tmp = path.join(B, '.tmp-' + pc.slug + '.html');
    fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${pc.html}</body></html>`);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    fs.unlinkSync(tmp);
    await p.screenshot({ path: path.join(OUT, `vf-natal-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  await b.close();
})();
