// Instagram novo · v2 (21/12). Pedro: v1 "convencional demais, precisa chamar mais atenção".
// Conceitos: mudança de casa, aviso com fita, mão com celular, "esse não / esse sim", placa de estrada.
// Fundos Higgsfield em ia/ (fora do git). Story 9:16. Sem oferta/preço/cupom/brinde/sorteio/promessa.
// Uso: NODE_PATH=$(npm root -g) node gerar5-v2.cjs → final-v2/ + prova5-v2.jpg
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1920;
const OUT = path.join(B, 'final-v2'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const LOGO = u('fotos/logo.png');
const NOVO = '@vermefreeoficial', VELHO = '@vermefree';

const base = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#153c2c;background:#f3efe2}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cap{font-family:Capra,Georgia,serif;font-weight:400}
.d{font-family:'Inter Display',Inter,sans-serif;font-weight:900;letter-spacing:-2.5px}
.cta{display:inline-flex;align-items:center;gap:16px;background:#153c2c;color:#fff;font-weight:900;font-size:46px;padding:30px 54px;border-radius:90px;box-shadow:0 18px 40px #0005;white-space:nowrap}
.cta b{color:#c6f24e}
.ctal{background:#c6f24e;color:#153c2c}.ctal b{color:#153c2c}
.bt{position:absolute;left:0;right:0;bottom:300px;text-align:center}
.site{font-size:28px;font-weight:800;margin-top:20px}
.av{border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 auto}
.av img{width:82%}
.ring{padding:6px;border-radius:50%;background:conic-gradient(#5ebc43,#c6f24e,#153c2c,#5ebc43)}
.ring>.av{border:5px solid #fff}
`;

const pecas = [
// 1 · Mudança de casa
{ n: '01', slug: 'mudamos-de-casa', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#f6efe2f5 0,#f6efe2cc 28%,#f6efe200 42%)}
.hd{position:absolute;top:200px;left:60px;right:60px}
.hd .k{display:inline-block;background:#e0342b;color:#fff;font-weight:900;font-size:32px;padding:10px 22px;border-radius:12px;transform:rotate(-2deg)}
.hd h1{margin-top:22px;font-size:132px;line-height:.9;color:#153c2c}.hd h1 em{font-style:normal;color:#3e8e2e}
.hd p{margin-top:24px;font-size:40px;line-height:1.3;color:#2b3c33;font-weight:600;max-width:820px}.hd p b{color:#153c2c;font-weight:900}
.lb{position:absolute;left:290px;top:1470px;width:460px;transform:rotate(-3deg);background:#fffdf6;border:4px solid #153c2c;border-radius:14px;padding:18px 20px;text-align:center;box-shadow:0 8px 20px #0003}
.lb small{display:block;font-weight:900;font-size:24px;letter-spacing:3px;color:#8a8f8c}
.lb b{font-size:52px;color:#8a8f8c;position:relative}.lb b:after{content:'';position:absolute;left:-10px;right:-10px;top:52%;height:10px;background:#e0342b;border-radius:6px;transform:rotate(-5deg)}
.pl{position:absolute;right:20px;top:740px;width:500px;transform:rotate(4deg);background:#153c2c;color:#fff;border-radius:22px;padding:24px 22px;text-align:center;box-shadow:0 20px 40px #0005;border:5px solid #c6f24e}
.pl small{display:block;font-weight:900;font-size:24px;letter-spacing:3px;color:#c6f24e}
.pl b{display:block;font-size:42px;margin-top:6px;letter-spacing:-1px}
.pl:before{content:'';position:absolute;left:50%;top:-40px;width:4px;height:40px;background:#555}
.bt{bottom:250px}`,
  body: `<img class="bg" src="${u('ia/caixas.png')}"><div class="sh"></div>
<div class="hd"><span class="k">📦 MUDAMOS!</span><h1 class="cap">Trocamos de <em>Instagram</em></h1><p>O antigo ${VELHO} ficou pra trás. Agora é <b>${NOVO}</b>.</p></div>
<div class="pl"><small>NOVA CASA</small><b>${NOVO}</b></div>
<div class="lb"><small>CASA ANTIGA</small><b class="d">${VELHO}</b></div>
<div class="bt" style="bottom:120px"><span class="cta">Siga <b>${NOVO}</b></span></div>` },

// 2 · Aviso oficial com fita
{ n: '02', slug: 'aviso-oficial', css: `
body{background:#c6f24e}
.fita{position:absolute;left:-100px;right:-100px;height:96px;background:repeating-linear-gradient(-45deg,#111 0 40px,#ffd400 40px 80px);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 30px #0004}
.fita span{background:#111;color:#ffd400;font-weight:900;font-size:40px;letter-spacing:4px;padding:6px 26px}
.f1{top:230px;transform:rotate(-6deg)}.f2{top:1400px;transform:rotate(5deg)}
.cd{position:absolute;top:420px;left:60px;right:60px;background:#fff;border-radius:40px;padding:56px 50px;box-shadow:0 30px 80px #153c2c55;transform:rotate(-1deg)}
.cd .top{display:flex;justify-content:space-between;align-items:center}
.cd img{height:58px}
.seal{width:150px;height:150px;border-radius:50%;background:#153c2c;color:#c6f24e;display:flex;flex-direction:column;align-items:center;justify-content:center;font-weight:900;font-size:22px;letter-spacing:1px;text-align:center;line-height:1.1;border:6px dashed #c6f24e;transform:rotate(10deg)}
.seal b{font-size:52px;line-height:1}
h1{margin-top:30px;font-size:110px;line-height:.92;color:#153c2c}h1 em{font-style:normal;color:#e0342b}
.tx{margin-top:30px;font-size:40px;line-height:1.35;color:#2b3c33}
.h{margin-top:30px;background:#153c2c;color:#c6f24e;border-radius:24px;padding:26px;text-align:center;font-size:76px}
.s{margin-top:22px;font-size:34px;text-align:center;font-weight:800;color:#153c2c}
.bt{bottom:230px}`,
  body: `<div class="fita f1"><span>AVISO OFICIAL · AVISO OFICIAL</span></div>
<div class="cd"><div class="top"><img src="${LOGO}"><div class="seal"><b>✓</b>PERFIL<br>OFICIAL</div></div>
<h1 class="d">Atenção: nosso Instagram <em>mudou.</em></h1>
<p class="tx">Nosso perfil oficial agora é:</p>
<div class="h d">${NOVO}</div>
<p class="s">O site continua o mesmo: vermefree.com.br</p></div>
<div class="fita f2"><span>AVISO OFICIAL · AVISO OFICIAL</span></div>
<div class="bt"><span class="cta">Siga <b>${NOVO}</b></span></div>` },

// 3 · Mão com celular mostrando o perfil novo
{ n: '03', slug: 'perfil-novo-na-mao', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#153c2cee 0,#153c2c99 16%,#0000 28%,#0000 78%,#153c2cdd 90%)}
.hd{position:absolute;top:110px;left:50px;right:50px;text-align:center;color:#fff}
.hd h1{font-size:62px;line-height:1.02}.hd h1 em{font-style:normal;color:#c6f24e}
.sc{position:absolute;left:276px;top:372px;width:530px;height:1124px;border-radius:44px;overflow:hidden;background:#fff;font-family:Inter,sans-serif;color:#111}
.sc .t{display:flex;justify-content:space-between;padding:58px 24px 10px;font-size:24px}.sc .t b{font-size:26px}
.sc .h{display:flex;align-items:center;gap:18px;padding:10px 24px}
.sc .st{display:flex;flex:1;justify-content:space-around;text-align:center}.sc .st b{display:block;font-size:24px}.sc .st small{font-size:15px;color:#555}
.sc .bio{padding:8px 24px;font-size:18px;line-height:1.35}.sc .bio b{display:block;font-size:20px}.sc .bio a{color:#1d4ed8;font-weight:700}
.sc .bt2{display:flex;gap:8px;padding:8px 24px 14px}.sc .bt2 span{flex:1;text-align:center;font-weight:800;font-size:20px;padding:12px;border-radius:12px;background:#efefef}
.sc .bt2 .s{background:#5ebc43;color:#fff;box-shadow:0 0 0 6px #5ebc4344}
.sc .g{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}.sc .g i{display:block;aspect-ratio:1;background-size:cover;background-position:center}
.nv{position:absolute;right:40px;top:520px;width:230px;height:230px;background:#e0342b;color:#fff;font-weight:900;font-size:56px;display:flex;align-items:center;justify-content:center;transform:rotate(12deg);clip-path:polygon(50% 0,61% 14%,79% 7%,82% 25%,100% 30%,90% 46%,100% 62%,83% 70%,81% 89%,63% 84%,50% 100%,37% 84%,19% 89%,17% 70%,0 62%,10% 46%,0 30%,18% 25%,21% 7%,39% 14%);z-index:3}
.seta{position:absolute;left:40px;top:760px;font-size:140px;color:#c6f24e;transform:rotate(-20deg);text-shadow:0 6px 20px #0006;z-index:3}
.bt{bottom:180px}`,
  body: `<img class="bg" src="${u('ia/mao.png')}"><div class="sh"></div>
<div class="sc"><div class="t"><span>‹</span><b>vermefreeoficial</b><span>⋯</span></div>
<div class="h"><div class="ring"><div class="av" style="width:104px;height:104px"><img src="${LOGO}"></div></div><div class="st"><div><b>6</b><small>posts</small></div><div><b>—</b><small>seguidores</small></div><div><b>—</b><small>seguindo</small></div></div></div>
<div class="bio"><b>VermeFree</b>Perfil oficial · Protocolos naturais de desparasitação<br><a>vermefree.com.br</a></div>
<div class="bt2"><span class="s">Seguir</span><span>Mensagem</span></div>
<div class="g">${[1, 2, 3, 4, 5, 6, 1, 2, 3].map(i => `<i style="background-image:url(${u('fotos/g' + i + '.jpg')})"></i>`).join('')}</div></div>
<div class="nv d">NOVO</div><div class="seta">➜</div>
<div class="hd"><h1 class="cap">Esse é o novo perfil oficial <em>da VermeFree</em></h1></div>
<div class="bt"><span class="cta ctal">Siga <b>${NOVO}</b></span><p class="site" style="color:#fff">Mesma marca, novo endereço.</p></div>` },

// 4 · Esse não / esse sim
{ n: '04', slug: 'esse-nao-esse-sim', css: `
body{background:#fff7e8}
.hd{position:absolute;top:200px;left:60px;right:60px;text-align:center}
.hd h1{font-size:92px;line-height:.98}.hd h1 em{font-style:normal;color:#e0342b}
.row{position:absolute;left:70px;right:70px;height:250px;background:#fff;border-radius:34px;box-shadow:0 18px 50px #0002;display:flex;align-items:center;gap:26px;padding:0 34px}
.row .av{width:150px;height:150px;border:4px solid #ddd}
.row b{display:block;font-size:46px;color:#111;letter-spacing:-1px}.row small{font-size:26px;color:#777}
.row .btn{margin-left:auto;font-weight:900;font-size:32px;padding:20px 28px;border-radius:16px}
.r1{top:620px;filter:grayscale(1)}.r1 .btn{background:#efefef;color:#111}
.r2{top:1050px;border:5px solid #5ebc43}.r2 .av{border-color:#5ebc43}.r2 .btn{background:#5ebc43;color:#fff}
.mk{position:absolute;font-family:'Comic Neue','Segoe Print',cursive;font-weight:900;font-size:64px;transform:rotate(-6deg)}
.m1{left:90px;top:900px;color:#e0342b}.m2{right:90px;top:1330px;color:#3e8e2e;transform:rotate(5deg)}
.c1{position:absolute;left:700px;top:660px;width:330px;height:170px;border:8px solid #e0342b;border-radius:50%;transform:rotate(-8deg)}
.x1{position:absolute;left:60px;right:60px;top:730px;height:12px;background:#e0342b;border-radius:8px;transform:rotate(-4deg)}
.c2{position:absolute;left:690px;top:1090px;width:340px;height:180px;border:8px solid #5ebc43;border-radius:50%;transform:rotate(6deg)}
.bt{bottom:260px}`,
  body: `<div class="hd"><h1 class="cap">Você ainda segue o nosso <em>perfil antigo?</em></h1></div>
<div class="row r1"><div class="av"><img src="${LOGO}"></div><div><b>${VELHO}</b><small>perfil antigo</small></div><span class="btn">Seguindo</span></div><div class="x1"></div>
<span class="mk m1">esse não ✗</span>
<div class="row r2"><div class="ring"><div class="av" style="width:140px;height:140px"><img src="${LOGO}"></div></div><div><b>${NOVO}</b><small>perfil oficial ✓</small></div><span class="btn">Seguir</span></div><div class="c2"></div>
<span class="mk m2">esse sim! ✓</span>
<div class="bt"><span class="cta">Siga <b>${NOVO}</b></span><p class="site">A gente mudou. Para continuar acompanhando a VermeFree, siga o novo.</p></div>` },

// 5 · Placa de estrada
{ n: '05', slug: 'placa-novo-endereco', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0b2a4aaa 0,#0b2a4a44 22%,#0000 30%,#0000 70%,#153c2cdd 84%)}
.hd{position:absolute;top:190px;left:50px;right:50px;text-align:center;color:#fff;text-shadow:0 4px 20px #0006}
.hd h1{font-size:96px;line-height:.98}.hd h1 em{font-style:normal;color:#c6f24e}
.sg{position:absolute;left:70px;top:625px;width:940px;height:380px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center}
.sg .ex{font-weight:900;font-size:30px;letter-spacing:4px;background:#fff;color:#0d5a34;padding:4px 18px;border-radius:8px;margin-bottom:18px}
.sg .old{font-size:48px;opacity:.75;position:relative}.sg .old:after{content:'';position:absolute;left:-8px;right:-8px;top:52%;height:8px;background:#e0342b;border-radius:6px}
.sg .new{font-family:'Inter Display',Inter,sans-serif;font-weight:800;font-size:86px;letter-spacing:-1px;margin-top:10px}
.sg .ar{font-size:70px;font-weight:900;margin-top:6px}
.bt{bottom:240px}`,
  body: `<img class="bg" src="${u('ia/placa.png')}"><div class="sh"></div>
<div class="hd"><h1 class="cap">Novo endereço, <em>mesma VermeFree</em></h1></div>
<div class="sg"><span class="ex">SAÍDA OFICIAL</span><span class="old">${VELHO}</span><span class="new">${NOVO}</span><span class="ar">→</span></div>
<div class="bt"><span class="cta ctal">Siga <b>${NOVO}</b></span><p class="site" style="color:#fff">Siga e não perca nada · vermefree.com.br</p></div>` },
];

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base}${pc.css}</style></head><body>${pc.body}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(OUT, `vf-instagram-novo-${pc.n}-${pc.slug}.png`) });
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close(); console.log('ok');
})();
