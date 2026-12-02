// Dia D 12–13/12 · refazer os 10 estáticos de venda (tarefa mcp-1796239450258-3-f1de2)
// Estilo das referências do Pedro (02/12): intestino 3D, barriga com camisa apertada,
// comparativo sem/com, "parasitas" 3D no vidro, órgão montado com plantas.
// Fundos gerados no Higgsfield (ia/bg1..8.png, sem texto); texto e preço em HTML.
// Copy só da ficha / material aprovado, sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar-ref10.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-ref'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const FINE = 'Oferta válida de 12/12 00h a 13/12 23h59 (Brasília). Brinde: 1 óleo de alho por pedido, nos 100 primeiros pedidos pagos.';
const card = (t = FINE) => `<div class="card"><img src="${u('fotos/logo.png')}"><p><b>vermefree.com.br</b> · 3x sem juros · frete grátis sem mínimo</p><small>${t}</small></div>`;
const bg = n => `<img class="bg" src="${u('ia/bg' + n + '.png')}">`;

const pecas = [
  { slug: '01-abertura-dia-d', html: `${bg(1)}
    <p class="kick g" style="top:70px"><s></s>12 e 13 de dezembro<s></s></p>
    <h1 class="big g" style="top:120px;font-size:200px">DIA D</h1>
    <p class="script g" style="top:330px">da VermeFree</p>
    <p class="sub dk" style="top:440px">“12% OFF em tudo, só 48h.”</p>
    <div class="pill g" style="top:930px">🚚 Frete grátis sem mínimo</div>
    <div class="pill r" style="top:1010px">🧄 Óleo de alho nos 100 primeiros</div>
    ${card()}` },
  { slug: '02-barriga-inchada', html: `${bg(2)}<div class="shade"></div>
    <h1 class="big y" style="top:150px;font-size:118px;line-height:1.02">BARRIGA<br>INCHADA, GASES,<br><span class="w">CANSAÇO SEM<br>EXPLICAÇÃO?</span></h1>
    <p class="sub w" style="top:740px">Cuide de dentro com o protocolo natural<br>de 30 dias da VermeFree.</p>
    <div class="outline" style="top:1010px">DIA D · <b>12% OFF EM TUDO</b> · 12 E 13/12</div>
    <div class="foot2"><span>vermefree.com.br</span><span>Frete grátis sem mínimo</span></div>` },
  { slug: '03-comparativo', html: `
    <div class="half l"></div><div class="half rr"></div>
    <img src="${u('fotos/logo.png')}" class="logo-tr">
    <h2 class="cmp-h g" style="left:40px">Sem cuidar<br>de dentro</h2>
    <h2 class="cmp-h y" style="left:580px">Com o protocolo<br>VermeFree</h2>
    <img src="${u('ia/bg3-cut.png')}" class="org" style="left:30px"><img src="${u('ia/bg4-cut.png')}" class="org" style="left:570px">
    <div class="vs">VS</div>
    <img src="${u('fotos/vf-pv2-adulto.png')}" class="prod-mid">
    <div class="list" style="left:40px">${['Barriga inchada', 'Gases', 'Cansaço', 'Vontade de doce'].map(t => `<p><i class="x">✕</i>${t}</p>`).join('')}</div>
    <div class="list" style="left:580px">${['Barriga mais leve', 'Mais disposição', '7 plantas em 30 dias', 'Apoio ao fígado'].map(t => `<p><i class="ok">✓</i>${t}</p>`).join('')}</div>
    <div class="band">DIA D · 12 e 13/12 · <b>12% OFF em tudo + frete grátis</b></div>` },
  { slug: '04-eles-moram', html: `${bg(5)}<div class="shadel"></div>
    <p class="kick2" style="top:120px">Vermes e parasitas</p>
    <h1 class="big w" style="top:180px;left:70px;text-align:left;font-size:112px;line-height:1">ELES<br>MORAM NO<br>INTESTINO.</h1>
    <p class="script y" style="top:560px;left:70px;text-align:left;font-size:96px">E dão sinais.</p>
    <p class="sub w" style="top:720px;left:70px;text-align:left;width:480px;font-size:34px">Barriga inchada, cansaço,<br>vontade de doce, coceira à noite.</p>
    <div class="pill g" style="top:1010px;left:70px;transform:none">DIA D · 12% OFF em tudo</div>
    ${card(FINE + ' Esses sinais podem ter várias causas; em caso de dúvida, procure um profissional de saúde.')}` },
  { slug: '05-7-plantas', html: `${bg(6)}
    <h1 class="cap g" style="top:50px;font-size:96px">7 plantas.<br>Nada escondido.</h1>
    <p class="sub dk" style="top:262px;font-size:32px"><span style="background:#fbf3e3;padding:4px 14px;border-radius:12px">Protocolo natural de 30 dias, com apoio ao fígado.</span></p>
    <div class="burst" style="top:1015px;right:50px">−12%</div>
    <div class="pill g" style="top:1150px;font-size:30px">DIA D · 12 e 13/12 · frete grátis</div>` },
  { slug: '06-kids-idade', html: `${bg(7)}
    <h1 class="big g" style="top:90px;left:400px;right:50px;text-align:right;font-size:96px;line-height:1">VERMES E<br>PARASITAS<br><span class="r">NÃO ESCOLHEM<br>IDADE.</span></h1>
    <img src="${u('fotos/vf-pv2-kids-5a9.png')}" style="position:absolute;width:420px;left:610px;top:520px">
    <p class="sub dk" style="top:945px;left:560px;right:40px;text-align:right;font-size:32px">VermeFree Kids: sem açúcar,<br>dose por idade.</p>
    <div class="pricetag" style="top:1050px;right:50px"><small>Kids a partir de</small><b>3x R$ 79,20</b><small>com 12% OFF no Dia D</small></div>
    <div class="foot2 dk"><span>vermefree.com.br</span><span>Frete grátis sem mínimo · 12 e 13/12</span></div>` },
  { slug: '07-brinde-oleo', html: `<div class="soft"></div>
    <p class="kick g" style="top:70px"><s></s>Brinde do Dia D<s></s></p>
    <h1 class="big g" style="top:120px;font-size:104px;line-height:1">OS 100 PRIMEIROS<br>PEDIDOS GANHAM</h1>
    <p class="script r" style="top:350px;font-size:104px">1 óleo de alho</p>
    <div class="photo" style="top:500px"><img src="${u('fotos/oleo-1.png')}"><span>🎁 Grátis</span></div>
    <div class="pill g" style="top:1030px">+ 12% OFF em tudo e frete grátis</div>
    ${card()}` },
  { slug: '08-barriga-leve-preco', html: `${bg(4)}<div class="whitefade"></div>
    <h1 class="big g" style="top:80px;font-size:120px;line-height:1">BARRIGA LEVE,</h1>
    <p class="script g" style="top:210px;font-size:110px">energia de volta.</p>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;width:560px;left:-20px;top:690px">
    <div class="pricetag big2" style="top:820px;right:50px"><small>Protocolo Adulto · 30 dias</small><b>3x R$ 101,78</b><small>sem juros, com 12% OFF</small></div>
    <div class="burst" style="top:640px;right:60px">−12%</div>
    <div class="foot2 dk"><span>vermefree.com.br</span><span>Dia D · 12 e 13/12 · frete grátis</span></div>` },
  { slug: '09-familia', html: `<div class="fullg"></div>
    <img src="${u('fotos/logo.png')}" class="logo-c">
    <h1 class="big w" style="top:120px;font-size:92px;line-height:1">UM PROTOCOLO PARA<br><span class="y">CADA UM DA CASA.</span></h1>
    <p class="sub w" style="top:340px;font-size:34px">Adulto e Kids, 30 dias, com o app avisando cada dose.</p>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:640px;left:220px;top:400px">
    <div class="duo" style="top:1000px"><p><small>Kit Família</small><b>3x R$ 337,33</b></p><p><small>Kids a partir de</small><b>3x R$ 79,20</b></p></div>
    <div class="band">DIA D · 12 e 13/12 · <b>12% OFF em tudo + frete grátis</b></div>` },
  { slug: '10-ultima-chance', html: `${bg(8)}
    <div class="urg">⏰ ÚLTIMA CHANCE · DOMINGO 13/12</div>
    <h1 class="big w" style="top:150px;font-size:150px;line-height:.95">ACABA HOJE</h1>
    <p class="script rr2" style="top:300px;font-size:110px">à meia-noite.</p>
    <div class="pill r" style="top:1010px;font-size:34px">12% OFF em tudo + frete grátis</div>
    <div class="foot2"><span>vermefree.com.br</span><span>Dia D · até 13/12 23h59</span></div>` },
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
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const tmp = path.join(B, '.tmp-' + pc.slug + '.html');
    fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${pc.html}</body></html>`);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    fs.unlinkSync(tmp);
    await p.screenshot({ path: path.join(OUT, `vf-diad-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  await b.close();
})();
