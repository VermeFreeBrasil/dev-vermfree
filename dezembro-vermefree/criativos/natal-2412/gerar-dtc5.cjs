// Natal Relâmpago 24–25/12 · peças 06–10 no estilo "DTC nativo" pedido na tarefa de 02/12
// (formatos comuns em marcas como BigBoom, Blessy e Gudday: notas do celular, comparativo,
// avaliação em destaque, lista de benefícios em fundo claro, notificação de última chance).
// Só formatos; nada da identidade dessas marcas. Oferta da ficha, sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar-dtc5.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-4x5'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const FINE = 'Oferta válida de 24/12 00h a 25/12 23h59 (Brasília). Brinde: 1 óleo de alho por pedido, nos 100 primeiros pedidos pagos.';
const foot = (t = FINE, dark) => `<div class="foot${dark ? ' dk' : ''}"><b>vermefree.com.br</b><small>${t}</small></div>`;
const offer = `<div class="offer"><span>12% OFF em tudo</span><i>+</i><span>frete grátis</span><i>+</i><span>óleo de alho nos 100 primeiros</span></div>`;

const pecas = [
  { slug: '06-notas-lista-natal', bg: 'cream', html: `
    <div class="notes">
      <div class="nbar"><span>‹ Notas</span><span>⋯</span></div>
      <h2>Lista de Natal 🎄</h2>
      <p class="nd">24 de dezembro</p>
      <ul>
        <li class="ok">Presentes da família</li>
        <li class="ok">Ceia encomendada</li>
        <li class="ok">Roupa pro dia 25</li>
        <li>Cuidar da barriga inchada <br>e do cansaço de todo mundo</li>
      </ul>
      <p class="hand">→ protocolo natural VermeFree, <b>12% OFF</b> só hoje e amanhã</p>
    </div>
    <div class="row"><img src="${u('fotos/vf-pv2-kit-familia.png')}" style="width:400px"><div>${offer}<div class="cta">Garantir com 12% OFF →</div></div></div>
    ${foot()}` },
  { slug: '07-comparativo', bg: 'cream', html: `
    <h1 class="dk" style="top:70px">Cuidar de dentro<br><em>do jeito certo.</em></h1>
    <div class="cmp">
      <div class="col us"><p class="ch">Protocolo VermeFree</p>
        <p>✓ 30 dias, com o app avisando cada dose</p><p>✓ 7 plantas, fórmula aberta</p><p>✓ Silimarina, apoio ao fígado</p><p>✓ Kids sem açúcar, dose por idade</p><p>✓ Garantia de 7 dias</p></div>
      <div class="col them"><p class="ch">Só o jeito comum</p>
        <p>✕ Dose única e pronto</p><p>✕ Sem acompanhamento</p><p>✕ Nada para o fígado</p><p>✕ Mesma coisa pra todo mundo</p><p>✕ Você se vira sozinho</p></div>
    </div>
    <div class="tagr">Natal Relâmpago · 24 e 25/12 · <b>12% OFF + frete grátis</b></div><div style="position:absolute;left:0;right:0;top:1060px;text-align:center"><div class="cta">Começar meu protocolo →</div></div>
    ${foot()}` },
  { slug: '08-avaliacao-natal', bg: 'green', html: `
    <div class="stars">★★★★★</div>
    <p class="q">“Segundo protocolo que realizo. Intestino parou de ficar estufado, só benefícios.”</p>
    <p class="qn">Luciana · compra verificada</p>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;left:320px;top:670px;width:440px">
    <div class="pill" style="top:1080px">🎁 Natal Relâmpago: <b>12% OFF + frete grátis</b> · só 24 e 25/12</div>
    ${foot('Avaliação real publicada no site (Judge.me). Resultados podem variar. ' + FINE, true)}` },
  { slug: '09-beneficios-oferta', bg: 'cream', html: `
    <p class="kk">Protocolo Adulto · 30 dias</p>
    <h1 class="dk" style="top:120px;font-size:78px">Barriga leve,<br><em>energia de volta.</em></h1>
    <div class="ben">
      <p><span>🌿</span>7 plantas, nada escondido</p>
      <p><span>🫀</span>Apoio ao fígado com Silimarina</p>
      <p><span>📱</span>App avisa cada dose</p>
      <p><span>🚚</span>Frete grátis no Natal</p>
      <p><span>🧄</span>Óleo de alho nos 100 primeiros</p>
    </div>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;right:30px;top:470px;width:470px">
    <div class="burst">−12%</div>
    <div class="pricebox"><small>só 24 e 25/12</small><b>12% OFF</b><span>+ frete grátis</span></div>
    ${foot()}` },
  { slug: '10-notificacao-ultima-chance', bg: 'lock', html: `
    <p class="clk">23:12</p><p class="dt">sexta-feira, 25 de dezembro</p>
    <div class="ntf"><div class="nh"><img src="${u('fotos/logo.png')}"><span>VERMEFREE</span><i>agora</i></div>
      <b>⏰ Últimas horas do Natal Relâmpago</b><p>12% OFF em tudo + frete grátis acabam à meia-noite. Depois, os preços voltam ao normal.</p></div>
    <div class="ntf sm"><div class="nh"><img src="${u('fotos/logo.png')}"><span>VERMEFREE</span><i>20:00</i></div>
      <b>Seu carrinho ainda está esperando 🛒</b><p>Protocolo natural de 30 dias para a família toda.</p></div>
    <div class="cta big">Aproveitar antes da meia-noite →</div>
    ${foot('Oferta válida até 25/12 às 23h59 (Brasília). Óleo de alho de brinde enquanto durarem os 100 primeiros pedidos pagos.', true)}` },
];

const css = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,Helvetica,Arial,sans-serif}
body.cream{background:#f5efe3;color:#163a28}
body.green{background:linear-gradient(160deg,#0f3d27,#07170f);color:#f6f5ec}
body.lock{background:radial-gradient(ellipse at 50% 20%,#2d5a43,#0b1a12 70%);color:#fff}
h1{position:absolute;left:60px;right:60px;text-align:center;font-family:Capra,Georgia,serif;font-weight:400;font-size:84px;line-height:1.02}
h1.dk{color:#163a28}h1 em{font-style:normal;color:#d81f2c}
.foot{position:absolute;left:50px;right:50px;bottom:30px;text-align:center;color:#3c5a4a}
.foot b{display:block;font-size:24px;margin-bottom:6px}.foot small{font-size:15px;opacity:.8}
.foot.dk{color:#dfe8e2}
.cta{display:inline-block;background:#1f8a4c;color:#fff;font-weight:800;font-size:34px;padding:24px 40px;border-radius:999px;box-shadow:0 10px 30px #1f8a4c55;margin-top:22px}
.cta.big{position:absolute;left:120px;right:120px;top:1040px;text-align:center;font-size:38px}
.offer{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.offer span{background:#d81f2c;color:#fff;font-weight:900;font-size:27px;padding:10px 16px;border-radius:10px}.offer i{font-style:normal;font-weight:900;color:#d81f2c;font-size:30px}
/* 06 notas */
.notes{position:absolute;left:70px;right:70px;top:60px;height:720px;background:#fffdf6;border-radius:34px;box-shadow:0 20px 60px #0002;padding:36px 54px;color:#1d1d1f}
.nbar{display:flex;justify-content:space-between;color:#e0a100;font-size:30px;font-weight:600;margin-bottom:26px}
.notes h2{font-size:58px;font-weight:800}.nd{color:#8a8a8e;font-size:24px;margin:6px 0 30px}
.notes ul{list-style:none}.notes li{font-size:38px;line-height:1.25;padding:12px 0 12px 66px;position:relative}
.notes li:before{content:'';position:absolute;left:0;top:14px;width:40px;height:40px;border-radius:50%;border:3px solid #c7c7cc}
.notes li.ok{color:#8a8a8e;text-decoration:line-through}.notes li.ok:before{background:#e0a100;border-color:#e0a100}
.notes li:not(.ok){font-weight:700}
.hand{margin-top:22px;font-size:34px;color:#1f6b41;font-weight:600}.hand b{color:#d81f2c}
.row{position:absolute;left:60px;right:60px;top:810px;display:flex;gap:30px;align-items:center}
/* 07 comparativo */
.cmp{position:absolute;left:50px;right:50px;top:300px;height:640px}
.col{position:absolute;top:0;width:470px;border-radius:28px;padding:30px 30px;font-size:28px;line-height:1.3}
.col p{margin:16px 0}.col .ch{font-weight:900;font-size:32px;margin:0 0 10px}
.us{left:0;background:#1f6b41;color:#fff;box-shadow:0 18px 40px #1f6b4155;height:640px}
.them{right:0;background:#e9e2d4;color:#7a7266;height:560px;top:40px}
.them .ch{color:#5c564c}
.cmpimg{position:absolute;left:300px;bottom:-60px;width:300px;filter:drop-shadow(0 20px 30px #0004)}
.tagr{position:absolute;left:60px;right:60px;top:985px;text-align:center;font-size:32px;color:#163a28}.tagr b{color:#d81f2c}
/* 08 avaliação */
.stars{position:absolute;top:110px;left:0;right:0;text-align:center;color:#ffc531;font-size:84px;letter-spacing:10px}
.q{position:absolute;top:220px;left:90px;right:90px;text-align:center;font-family:Capra,Georgia,serif;font-size:58px;line-height:1.12}
.qn{position:absolute;top:600px;left:0;right:0;text-align:center;font-size:30px;color:#c0de96;font-weight:700}
.pill{position:absolute;left:70px;right:70px;text-align:center;background:#d81f2c;color:#fff;font-size:32px;padding:22px;border-radius:20px}
/* 09 benefícios */
.kk{position:absolute;top:60px;left:0;right:0;text-align:center;font-weight:800;letter-spacing:4px;text-transform:uppercase;color:#1f6b41;font-size:28px}
.ben{position:absolute;left:70px;top:470px;width:520px}
.ben p{display:flex;align-items:center;gap:18px;font-size:33px;font-weight:700;margin:0 0 26px;color:#163a28}
.ben span{width:66px;height:66px;flex:none;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:34px;box-shadow:0 6px 16px #0001}
.burst{position:absolute;right:70px;top:430px;width:170px;height:170px;border-radius:50%;background:#d81f2c;color:#fff;font-weight:900;font-size:52px;display:grid;place-items:center;transform:rotate(-10deg);box-shadow:0 10px 30px #d81f2c66}
.pricebox{position:absolute;left:70px;right:70px;top:1010px;background:#163a28;color:#fff;border-radius:24px;padding:22px 30px;display:flex;align-items:center;justify-content:space-between}
.pricebox small{font-size:26px;color:#c0de96;font-weight:700}.pricebox b{font-size:60px;color:#ff4a55}.pricebox span{font-size:26px}
/* 10 notificação */
.clk{position:absolute;top:110px;left:0;right:0;text-align:center;font-size:190px;font-weight:200;letter-spacing:-4px}
.dt{position:absolute;top:340px;left:0;right:0;text-align:center;font-size:34px;opacity:.85}
.ntf{position:absolute;left:70px;right:70px;top:470px;background:#ffffffe8;color:#111;border-radius:34px;padding:28px 34px;box-shadow:0 20px 50px #0005}
.ntf.sm{top:770px;opacity:.85;transform:scale(.95)}
.nh{display:flex;align-items:center;gap:14px;color:#666;font-size:22px;font-weight:700;margin-bottom:14px}
.nh img{height:44px;background:#fff;border-radius:10px;padding:4px 8px;border:1px solid #ddd}.nh i{margin-left:auto;font-style:normal;font-weight:400}
.ntf b{font-size:36px;display:block;margin-bottom:8px}.ntf p{font-size:30px;line-height:1.3;color:#333}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const tmp = path.join(B, '.tmp-' + pc.slug + '.html');
    fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${css}</style></head><body class="${pc.bg}">${pc.html}</body></html>`);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    fs.unlinkSync(tmp);
    await p.screenshot({ path: path.join(OUT, `vf-natal-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  await b.close();
})();
