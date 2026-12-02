// Semana da Lua Nova 15–21/12 · refazer os 20 estáticos de venda (tarefa mcp-1796239450259-5-4b948)
// Mesmo estilo dos 10 do Dia D (referências do Pedro, 02/12): ilustração 3D/foto + texto forte.
// Fundos gerados no Higgsfield (ia/bg1..11.png, sem texto); comparativo reaproveita os cortes do Dia D.
// Oferta da ficha v2: 10% OFF em tudo, frete grátis acima de R$ 299, manual em PDF acima de R$ 500.
// Preço só parcelado. Lua faz parte, mas não é o foco da copy. Sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar-ref20.cjs   
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-ref'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const FINE = 'Oferta válida de 15/12 00h a 21/12 23h59 (Brasília). Frete grátis acima de R$ 299. Manual em PDF nos pedidos acima de R$ 500.';
const SINAIS = ' Esses sinais podem ter várias causas; em caso de dúvida, procure um profissional de saúde.';
const card = (t = FINE) => `<div class="card"><img src="${u('fotos/logo.png')}"><p><b>vermefree.com.br</b> · 3x sem juros · frete grátis acima de R$ 299</p><small>${t}</small></div>`;
const bg = n => `<img class="bg" src="${u('ia/bg' + n + '.png')}">`;
const band = (t = 'SEMANA DA LUA NOVA · 15 a 21/12 · ', b = '10% OFF em tudo') => `<div class="band">${t}<b>${b}</b></div>`;
const foot2 = (r = 'Lua Nova · 10% OFF até 21/12', dk) => `<div class="foot2${dk ? ' dk' : ''}"><span>vermefree.com.br</span><span>${r}</span></div>`;

const pecas = [
  { slug: '01-abertura', html: `${bg(1)}
    <p class="kick w" style="top:70px"><s></s>15 a 21 de dezembro<s></s></p>
    <h1 class="big w" style="top:120px;font-size:120px">SEMANA DA</h1>
    <p class="script lg" style="top:250px;font-size:130px">Lua Nova</p>
    <p class="sub w" style="top:430px">“10% OFF em tudo, a semana toda.”</p>
    <div class="pill g" style="top:930px">🚚 Frete grátis acima de R$ 299</div>
    <div class="pill r" style="top:1010px">📘 Manual de brinde acima de R$ 500</div>
    ${card()}` },
  { slug: '02-barriga-jeans', html: `${bg(2)}<div class="shadetop"></div>
    <h1 class="big w" style="top:70px;font-size:96px;line-height:1.02">BARRIGA INCHADA,<br>GASES, CANSAÇO,<br><span class="y">VONTADE DE DOCE?</span></h1>
    <p class="sub w" style="top:400px;font-size:38px">Cuide de dentro com <b class="y">10% OFF</b> na Semana da Lua Nova.</p>
    <div class="outline dkbg" style="top:1150px">10% OFF EM TUDO · <b>15 A 21/12</b></div>` },
  { slug: '03-comparativo', html: `<div class="half l"></div><div class="half rr"></div>
    <img src="${u('fotos/logo.png')}" class="logo-tr">
    <h2 class="cmp-h g" style="left:40px">Sem cuidar<br>de dentro</h2>
    <h2 class="cmp-h y" style="left:580px">Com o protocolo<br>VermeFree</h2>
    <img src="${u('ia/cmp-sem.png')}" class="org" style="left:30px"><img src="${u('ia/cmp-com.png')}" class="org" style="left:570px">
    <div class="vs">VS</div>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" class="prod-mid" style="left:330px;width:420px;top:580px">
    <div class="list" style="left:40px">${['Barriga inchada', 'Gases', 'Cansaço', 'Vontade de doce'].map(t => `<p><i class="x">✕</i>${t}</p>`).join('')}</div>
    <div class="list" style="left:580px">${['Barriga mais leve', 'Mais disposição', '7 plantas em 30 dias', 'Apoio ao fígado'].map(t => `<p><i class="ok">✓</i>${t}</p>`).join('')}</div>
    ${band()}` },
  { slug: '04-eles-moram', html: `${bg(3)}<div class="shadebot"></div>
    <p class="kick lg" style="top:70px"><s></s>Vermes e parasitas<s></s></p>
    <h1 class="big w" style="top:130px;font-size:120px;line-height:1">ELES MORAM<br>NO INTESTINO.</h1>
    <p class="script lg" style="top:390px;font-size:100px">E dão sinais.</p>
    <p class="sub w" style="top:960px;font-size:36px">Barriga inchada, cansaço, vontade de doce, coceira à noite.</p>
    <div class="pill g" style="top:1070px">Lua Nova · 10% OFF em tudo</div>
    <p class="fine w">${FINE + SINAIS}</p>` },
  { slug: '05-7-plantas-preco', html: `${bg(4)}
    <h1 class="cap g" style="top:50px;font-size:96px">7 plantas.<br>Nada escondido.</h1>
    <p class="sub dk" style="top:270px;font-size:32px">Protocolo natural de 30 dias, com apoio ao fígado.</p>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;width:470px;left:305px;top:590px;filter:drop-shadow(0 18px 24px #0004)">
    <div class="pricetag" style="top:1130px;left:300px;right:300px;padding:12px 20px"><b style="font-size:54px">3x R$ 104,10</b><small>Adulto · com 10% OFF até 21/12</small></div>` },
  { slug: '06-kids-noite', html: `${bg(5)}<div class="shadetop"></div>
    <h1 class="big w" style="top:70px;font-size:96px;line-height:1.02">SONO AGITADO.<br>COCEIRA À NOITE.<br><span class="y">RANGER DE DENTES?</span></h1>
    <p class="sub w" style="top:410px;font-size:36px">Vermes e parasitas não escolhem idade.</p>
    <img src="${u('fotos/vf-pv2-kids-2a4.png')}" style="position:absolute;width:380px;left:660px;top:640px;filter:drop-shadow(0 18px 24px #0008)">
    <div class="pricetag" style="top:1000px;left:60px"><small>VermeFree Kids, sem açúcar</small><b>3x R$ 81,00</b><small>a partir de, com 10% OFF</small></div>
    <p class="fine w">${FINE + SINAIS}</p>` },
  { slug: '07-frete-caixa', html: `${bg(6)}
    <p class="kick g" style="top:70px"><s></s>Semana da Lua Nova<s></s></p>
    <h1 class="big g" style="top:120px;font-size:130px;line-height:.95">FRETE GRÁTIS</h1>
    <p class="script r" style="top:255px;font-size:96px">acima de R$ 299</p>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:560px;left:260px;top:560px;filter:drop-shadow(0 18px 24px #0004)">
    <div class="pill g" style="top:1150px;font-size:32px">Kit Família 3x R$ 345,00 · já leva frete grátis e o manual</div>` },
  { slug: '08-manual-brinde', html: `${bg(7)}
    <p class="kick g" style="top:70px"><s></s>Brinde da Lua Nova<s></s></p>
    <h1 class="big g" style="top:115px;font-size:86px;line-height:1">ACIMA DE R$ 500,<br>O MANUAL VAI JUNTO.</h1>
    <p class="sub dk" style="top:320px;font-size:34px">Manual da desparasitação VermeFree, em PDF.</p>
    <div class="page" style="left:170px;top:760px;width:340px"><small>VermeFree</small><b>Manual da<br>desparasitação</b><i>🌿</i></div>
    <div class="page" style="left:580px;top:760px;width:300px"><p>✓ Como fazer os 30 dias</p><p>✓ Rotina da casa toda</p><p>✓ Dicas de alimentação</p></div>
    <div class="burst" style="top:470px;right:60px;font-size:44px">PDF<br>grátis</div>
    <p class="fine dk">${FINE} Manual digital, enviado depois da compra.</p>` },
  { slug: '09-vontade-de-doce', html: `<div style="position:absolute;inset:0;background:#f7acca"></div><img class="bg" src="${u('ia/bg8.png')}" style="top:300px;height:1350px">
    <h1 class="big w" style="top:60px;font-size:104px;line-height:1;text-shadow:0 6px 24px #c2185b88">VONTADE DE DOCE<br>TODA HORA?</h1>
    <p class="sub dk" style="top:290px;font-size:34px">Barriga inchada, cansaço e vontade de doce<br>são sinais que muita gente ignora.</p>
    <div class="pill g" style="top:420px">Cuide de dentro com 10% OFF</div>
    <p class="fine dk">${FINE + SINAIS}</p>` },
  { slug: '10-cansaco', html: `${bg(9)}
    <h1 class="big g" style="top:90px;left:70px;text-align:left;font-size:116px;line-height:1">CANSAÇO<br>SEM<br><span class="r">EXPLICAÇÃO?</span></h1>
    <p class="sub dk" style="top:480px;left:70px;text-align:left;width:520px;font-size:34px">Cuide de dentro: protocolo natural de 30 dias, 7 plantas e apoio ao fígado.</p>
    <div class="pill g" style="top:700px;left:70px;margin:0">10% OFF em tudo · até 21/12</div>
    ${card(FINE + SINAIS)}` },
  { slug: '11-figado', html: `${bg(10)}
    <h1 class="big g" style="top:80px;font-size:108px;line-height:1">APOIO AO FÍGADO</h1>
    <p class="script r" style="top:220px;font-size:100px">com silimarina.</p>
    <p class="sub dk" style="top:370px;font-size:34px">Além das 7 plantas, o protocolo cuida do fígado nos 30 dias.</p>
    <div class="pill g" style="top:1060px">Adulto 3x R$ 104,10 com 10% OFF</div>
    ${foot2('Semana da Lua Nova · 15 a 21/12', 1)}` },
  { slug: '12-app-doses', html: `${bg(11)}
    <h1 class="big w" style="top:60px;font-size:104px;line-height:1">O APP AVISA<br><span class="lg">CADA DOSE.</span></h1>
    <div class="screen"><img src="${u('fotos/logo.png')}"><p class="sd">Protocolo Adulto</p><p class="day">Dia 12 <small>de 30</small></p>
      <div class="bar"><i style="width:40%"></i></div>
      <p class="it ok">✓ Dose da manhã</p><p class="it">⏰ Dose da noite · 20h</p><p class="it">🌿 Faltam 18 dias</p></div>
    <div class="pill r" style="top:1150px;font-size:32px">30 dias sem esquecer · 10% OFF até 21/12</div>` },
  { slug: '13-notas-lista', html: `<div class="soft"></div>
    <div class="notes"><div class="nbar"><span>‹ Notas</span><span>⋯</span></div>
      <h2>Semana 15 a 21/12</h2><p class="nd">Lista</p>
      <ul><li class="ok">Comprar presentes</li><li class="ok">Marcar a ceia</li><li class="ok">Arrumar a casa</li>
      <li>Cuidar da barriga inchada e do cansaço de todo mundo</li></ul>
      <p class="hand">→ protocolo VermeFree com <b>10% OFF</b> até 21/12</p></div>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:420px;left:600px;top:840px">
    <div class="pill g" style="top:1000px;left:70px;margin:0;font-size:30px">Frete grátis acima de R$ 299</div>
    ${foot2('Semana da Lua Nova', 1)}` },
  { slug: '14-avaliacao', html: `<div class="fullg"></div>
    <div class="stars">★★★★★</div>
    <p class="q">“Segundo protocolo que realizo. Intestino parou de ficar estufado, só benefícios.”</p>
    <p class="qn">Luciana · compra verificada</p>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;left:310px;top:620px;width:460px">
    <div class="pill r" style="top:1100px;font-size:32px">Lua Nova: 10% OFF em tudo até 21/12</div>
    <p class="fine w">Avaliação real publicada no site (Judge.me). Resultados podem variar. ${FINE}</p>` },
  { slug: '15-sinais-lista', html: `<div class="half l" style="width:1080px"></div>
    <img src="${u('fotos/logo.png')}" class="logo-c">
    <h1 class="big g" style="top:120px;font-size:96px;line-height:1">SINAIS QUE MUITA<br><span class="r">GENTE IGNORA</span></h1>
    <div class="list" style="left:70px;top:390px;width:520px">${['Barriga inchada', 'Gases', 'Cansaço', 'Vontade de doce', 'Coceira à noite', 'Sono agitado'].map(t => `<p><i class="x">●</i>${t}</p>`).join('')}</div>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;width:480px;left:590px;top:470px;filter:drop-shadow(0 18px 24px #0004)">
    <div class="pill g" style="top:1000px;font-size:34px">Cuide de dentro com 10% OFF até 21/12</div>
    ${card(FINE + SINAIS)}` },
  { slug: '16-adulto-preco', html: `<div class="dark"></div>
    <p class="kick lg" style="top:70px"><s></s>Protocolo Adulto · 30 dias<s></s></p>
    <h1 class="big w" style="top:120px;font-size:120px;line-height:1">CUIDE DE DENTRO</h1>
    <p class="script rr2" style="top:250px;font-size:110px">com 10% OFF.</p>
    <img src="${u('fotos/vf-pv2-adulto.png')}" style="position:absolute;width:640px;left:220px;top:400px;filter:drop-shadow(0 0 60px #2c8a3c88)">
    <div class="pricetag" style="top:1000px;left:300px;right:300px"><b>3x R$ 104,10</b><small>sem juros · até 21/12</small></div>
    ${foot2('Frete grátis acima de R$ 299')}` },
  { slug: '17-familia', html: `<div class="fullg"></div>
    <img src="${u('fotos/logo.png')}" class="logo-c">
    <h1 class="big w" style="top:120px;font-size:92px;line-height:1">UM PROTOCOLO PARA<br><span class="y">CADA UM DA CASA.</span></h1>
    <p class="sub w" style="top:340px;font-size:34px">Adulto e Kids, 30 dias, com o app avisando cada dose.</p>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:640px;left:220px;top:400px">
    <div class="duo" style="top:1000px"><p><small>Kit Família</small><b>3x R$ 345,00</b></p><p><small>Kids a partir de</small><b>3x R$ 81,00</b></p></div>
    ${band()}` },
  { slug: '18-kids-idades', html: `<div class="soft"></div>
    <p class="kick g" style="top:70px"><s></s>VermeFree Kids<s></s></p>
    <h1 class="big g" style="top:120px;font-size:110px;line-height:1">UMA DOSE PARA<br><span class="r">CADA IDADE.</span></h1>
    <p class="sub dk" style="top:370px;font-size:36px">Sem açúcar. Do jeito que criança aceita.</p>
    <img src="${u('fotos/vf-pv2-kids-2a4.png')}" style="position:absolute;width:470px;left:60px;top:450px">
    <img src="${u('fotos/vf-pv2-kids-5a9.png')}" style="position:absolute;width:470px;left:550px;top:450px">
    <div class="duo" style="top:960px"><p><small>Kids 2 a 4 anos</small><b>3x R$ 81,00</b></p><p><small>Kids 5 a 9 anos</small><b>3x R$ 116,70</b></p></div>
    ${band()}` },
  { slug: '19-lua-nova-comecou', html: `<div class="night"></div><div class="moon"></div>
    <p class="kick lg" style="top:430px"><s></s>15 a 21 de dezembro<s></s></p>
    <h1 class="big w" style="top:480px;font-size:130px;line-height:1">A SEMANA DA<br>LUA NOVA</h1>
    <p class="script lg" style="top:740px;font-size:100px">começou.</p>
    <p class="sub w" style="top:900px;font-size:38px">10% OFF em tudo para começar seus 30 dias.</p>
    ${card()}` },
  { slug: '20-ultimo-dia', html: `<div class="redbg"></div>
    <div class="urg" style="background:#111">⏰ ÚLTIMO DIA · SEGUNDA 21/12</div>
    <h1 class="big w" style="top:150px;font-size:150px;line-height:.95">ACABA HOJE</h1>
    <p class="script y" style="top:300px;font-size:104px">às 23h59.</p>
    <img src="${u('fotos/vf-pv2-kit-familia.png')}" style="position:absolute;width:600px;left:240px;top:440px;filter:drop-shadow(0 20px 30px #0006)">
    <div class="pill" style="top:1040px;background:#fff;color:#c4141f;font-size:36px">10% OFF em tudo · frete grátis acima de R$ 299</div>
    ${foot2('Semana da Lua Nova · até 21/12 23h59')}` },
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

.lg{color:#a6e36b}
.shadetop{position:absolute;inset:0;background:linear-gradient(#000d,#0009 30%,#0000 55%,#0000 80%,#0008)}
.shadebot{position:absolute;inset:0;background:linear-gradient(#000 0,#0000 40%,#0000 60%,#000d 85%)}
.outline.dkbg{background:#0009}
.fine{position:absolute;left:60px;right:60px;bottom:20px;text-align:center;font-size:17px;padding:8px 16px;border-radius:12px;background:#ffffffd0}
.fine.w{background:#000000a0}
.page{position:absolute;height:400px;color:#1e2a22;transform:rotate(-1.5deg);text-align:center}
.page small{display:block;font-size:24px;font-weight:700;color:#2c8a3c;letter-spacing:2px;text-transform:uppercase;margin-top:40px}
.page b{display:block;font-family:Cap;font-size:50px;line-height:1.05;margin-top:18px;color:#1f6b2e}.page i{display:block;font-size:80px;font-style:normal;margin-top:20px}
.page p{font-size:25px;font-weight:700;text-align:left;margin:46px 0 0 20px}
.screen{position:absolute;left:363px;top:340px;width:352px;height:730px;padding:30px 26px;text-align:left;color:#1e2a22}
.screen img{height:44px}.screen .sd{font-size:22px;color:#666;margin-top:18px;font-weight:600}
.screen .day{font-size:64px;font-weight:900;color:#1f6b2e}.screen .day small{font-size:28px;color:#666}
.screen .bar{height:16px;background:#e3efe2;border-radius:9px;margin:14px 0 26px}.screen .bar i{display:block;height:100%;background:#2c8a3c;border-radius:9px}
.screen .it{font-size:24px;font-weight:700;background:#f3f6f1;border-radius:16px;padding:16px;margin-bottom:14px}.screen .it.ok{color:#2c8a3c}
.notes{position:absolute;left:70px;right:70px;top:80px;height:720px;background:#fffdf5;border-radius:30px;padding:30px 44px;box-shadow:0 20px 50px #0002}
.nbar{display:flex;justify-content:space-between;color:#d9a400;font-size:30px;font-weight:600}
.notes h2{font-size:56px;margin-top:24px;font-weight:900}.nd{color:#888;font-size:24px;margin:6px 0 20px}
.notes ul{list-style:none;padding:0}.notes li{font-size:36px;margin:0 0 18px;padding-left:56px;position:relative}
.notes li:before{content:'';position:absolute;left:0;top:4px;width:36px;height:36px;border:3px solid #d9a400;border-radius:50%}
.notes li.ok{text-decoration:line-through;color:#999}.notes li.ok:before{background:#d9a400}
.hand{font-family:Cap;color:#1f6b2e;font-size:40px;margin-top:20px}.hand b{color:#d81f2c}
.stars{position:absolute;top:110px;left:0;right:0;text-align:center;color:#f5d35a;font-size:80px;letter-spacing:10px}
.q{position:absolute;top:230px;left:90px;right:90px;text-align:center;color:#fff;font-family:Cap;font-size:58px;line-height:1.15}
.qn{position:absolute;top:530px;left:0;right:0;text-align:center;color:#c0de96;font-size:30px;font-weight:700}
.dark{position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,#173d20,#050805 70%)}
.night{position:absolute;inset:0;background:radial-gradient(circle at 75% 15%,#1d2f55,#070b18 65%)}
.moon{position:absolute;right:150px;top:110px;width:220px;height:220px;border-radius:50%;box-shadow:inset -22px 8px 0 0 #f1edd6;filter:drop-shadow(0 0 30px #f1edd666);transform:rotate(-20deg)}
.redbg{position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#e3262f,#7d0a10 80%)}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const tmp = path.join(B, '.tmp-' + pc.slug + '.html');
    fs.writeFileSync(tmp, `<html><head><meta charset="utf-8"><style>${css}</style></head><body>${pc.html}</body></html>`);
    await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    fs.unlinkSync(tmp);
    await p.screenshot({ path: path.join(OUT, `vf-luanova-${pc.slug}.png`) });
    console.log('ok', pc.slug);
  }
  await b.close();
})();
