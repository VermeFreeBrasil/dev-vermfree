// Instagram novo (perfil reserva) · 5 estáticos story 9:16 · 21/12 (relação do Otávio, tarefa 96a0f).
// Campanha de visitas ao perfil. Mensagem: a VermeFree trocou de Instagram, antigo @vermefree, novo @vermefreeoficial,
// site continua vermefree.com.br. Sem oferta, preço, cupom, brinde, sorteio, promessa ou antes/depois.
// Estilo DTC nativo (referências BigBoom/Blessy/Gudday) com a identidade VermeFree. Perfis desenhados (mockup), sem print real.
// Uso: NODE_PATH=$(npm root -g) node gerar5.cjs → final/ + prova5.jpg
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1920;
const OUT = path.join(B, 'final'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const LOGO = u('fotos/logo.png');
const NOVO = '@vermefreeoficial', VELHO = '@vermefree';

const base = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#153c2c;background:#f3efe2}
.cap{font-family:Capra,Georgia,serif;font-weight:400}
.disp{font-family:'Inter Display',Inter,sans-serif;font-weight:900;letter-spacing:-2px}
.cta{display:inline-flex;align-items:center;gap:16px;background:#153c2c;color:#fff;font-weight:900;font-size:44px;padding:30px 52px;border-radius:90px;box-shadow:0 18px 40px #153c2c44;white-space:nowrap}
.cta b{color:#c0de96}
.lime{background:linear-gradient(180deg,#d8f0b0,#c0de96);color:#153c2c}.lime b{color:#153c2c}
.site{font-size:28px;font-weight:700;color:#3e6b52;margin-top:22px}
.av{border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 auto}
.av img{width:82%}
.ring{padding:6px;border-radius:50%;background:conic-gradient(#5ebc43,#c0de96,#153c2c,#5ebc43)}
.ring>.av{border:5px solid #fff}
`;
// mini perfil estilo app (mockup, sem marca do Instagram)
const perfil = (handle, opts = {}) => `
<div class="pf ${opts.cls || ''}">
  <div class="pf-top"><span>‹</span><b>${handle}</b><span>⋯</span></div>
  <div class="pf-hd">
    <div class="ring"><div class="av" style="width:${opts.av || 150}px;height:${opts.av || 150}px"><img src="${LOGO}"></div></div>
    <div class="pf-st"><div><b>${opts.posts || '6'}</b><small>posts</small></div><div><b>${opts.seg || '—'}</b><small>seguidores</small></div><div><b>${opts.sg || '—'}</b><small>seguindo</small></div></div>
  </div>
  <div class="pf-bio"><b>VermeFree</b><span>${opts.bio || 'Perfil oficial · Protocolos naturais de desparasitação para adultos e crianças'}</span><a>vermefree.com.br</a></div>
  <div class="pf-bt"><span class="${opts.btcls || 'seg'}">${opts.bt || 'Seguir'}</span><span class="msg">Mensagem</span></div>
  ${opts.grid === false ? '' : `<div class="pf-gr">${(opts.rows === 1 ? [1, 2, 3] : [1, 2, 3, 4, 5, 6]).map(i => `<i style="background-image:url(${u('fotos/g' + i + '.jpg')})"></i>`).join('')}</div>`}
</div>`;
const pfcss = `
.pf{background:#fff;border-radius:44px;overflow:hidden;box-shadow:0 30px 70px #153c2c33;color:#111;font-family:Inter,sans-serif}
.pf-top{display:flex;justify-content:space-between;align-items:center;padding:26px 30px 10px;font-size:30px}
.pf-top b{font-size:30px;font-weight:800}
.pf-hd{display:flex;align-items:center;gap:26px;padding:14px 30px}
.pf-st{display:flex;flex:1;justify-content:space-around;text-align:center}
.pf-st b{display:block;font-size:30px}.pf-st small{font-size:20px;color:#555}
.pf-bio{padding:6px 30px 14px;font-size:22px;line-height:1.35}
.pf-bio b{display:block;font-size:24px}.pf-bio span{display:block;color:#333}.pf-bio a{color:#1d4ed8;font-weight:700}
.pf-bt{display:flex;gap:12px;padding:0 30px 20px}
.pf-bt span{flex:1;text-align:center;font-weight:800;font-size:24px;padding:14px;border-radius:14px;background:#efefef;color:#111}
.pf-bt .seg{background:#5ebc43;color:#fff}
.pf-gr{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
.pf-gr i{display:block;aspect-ratio:1;background-size:cover;background-position:center}
`;

const pecas = [
// 1 · Antigo x Novo
{ n: '01', slug: 'antigo-x-novo', css: pfcss + `
body{background:radial-gradient(ellipse 90% 60% at 50% 40%,#fffdf6 0,#efe9d8 75%)}
.hd{position:absolute;top:220px;left:70px;right:70px;text-align:center}
.hd h1{font-size:120px;line-height:.98}.hd h1 em{font-style:normal;color:#3e8e2e}
.hd p{margin-top:30px;font-size:46px;line-height:1.3;color:#33463b}.hd p b{color:#153c2c}
.ph{position:absolute;top:700px;width:500px}.ph .pf-st small{font-size:16px}.ph .pf-st b{font-size:26px}.ph .pf-top b{font-size:26px}
.l{left:20px;transform:rotate(-4deg);filter:grayscale(1);opacity:.55}
.r{right:20px;transform:rotate(3deg)}
.x{position:absolute;left:110px;top:800px;width:320px;height:320px;z-index:3}
.x:before,.x:after{content:'';position:absolute;left:-20px;right:-20px;top:50%;height:34px;margin-top:-17px;background:#e0342b;border-radius:20px;transform:rotate(45deg);box-shadow:0 6px 20px #0003}
.x:after{transform:rotate(-45deg)}
.tag{position:absolute;font-weight:900;font-size:30px;padding:10px 22px;border-radius:14px;z-index:4}
.t1{left:60px;top:650px;background:#8a8f8c;color:#fff}
.t2{right:60px;top:640px;background:#5ebc43;color:#fff;box-shadow:0 0 0 8px #5ebc4333}
.ar{position:absolute;left:470px;top:1180px;font-size:120px;color:#153c2c;z-index:5;font-weight:900}
.pf .pf-gr{display:none}
.bt{position:absolute;left:0;right:0;bottom:330px;text-align:center}`,
  body: `<div class="hd"><h1 class="cap">Trocamos de <em>Instagram</em></h1><p>O antigo ${VELHO} ficou pra trás. Agora é <b>${NOVO}</b>.</p></div>
<span class="tag t1">ANTIGO</span><span class="tag t2">NOVO ✓</span>
<div class="ph l">${perfil(VELHO, { av: 110, grid: false, bio: 'VermeFree', bt: 'Seguindo', btcls: '' })}</div><div class="x"></div>
<div class="ph r">${perfil('vermefreeoficial', { av: 110, grid: false })}</div>
<div class="ar">→</div>
<div class="bt"><span class="cta">Siga <b>${NOVO}</b></span><p class="site">Site oficial continua: vermefree.com.br</p></div>` },

// 2 · Comunicado oficial
{ n: '02', slug: 'comunicado-oficial', css: `
body{background:#153c2c}
.cd{position:absolute;top:250px;left:60px;right:60px;bottom:330px;background:#fffdf6;border-radius:44px;padding:64px 60px;box-shadow:0 30px 80px #0007;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between}
.top img{height:64px}
.sl{font-weight:900;font-size:24px;letter-spacing:2px;color:#fff;background:#3e8e2e;padding:10px 18px;border-radius:10px}
.wa{margin-top:70px;display:inline-flex;align-self:flex-start;gap:14px;align-items:center;font-weight:900;font-size:34px;color:#b45309;background:#fef3c7;padding:14px 24px;border-radius:16px}
h1{margin-top:34px;font-size:104px;line-height:1;color:#153c2c}
.tx{margin-top:44px;font-size:46px;line-height:1.38;color:#2b3c33}
.bx{margin-top:56px;border:3px solid #c0de96;background:#f1f8e8;border-radius:28px;padding:36px 38px;font-size:42px;line-height:1.7}
.bx b{color:#153c2c}.bx span{color:#3e8e2e;font-weight:900}
.sg{margin-top:auto;font-size:28px;color:#6b7b72;border-top:2px dashed #d8d4c4;padding-top:24px}
.bt{position:absolute;left:0;right:0;bottom:150px;text-align:center}`,
  body: `<div class="cd"><div class="top"><img src="${LOGO}"><span class="sl">COMUNICADO OFICIAL</span></div>
<span class="wa">⚠️ Atenção</span>
<h1 class="disp">Nosso Instagram mudou.</h1>
<p class="tx">Nosso perfil oficial agora é <b>${NOVO}</b>. O site continua o mesmo.</p>
<div class="bx"><span>✓</span> Instagram oficial: <b>${NOVO}</b><br><span>✓</span> Site oficial: <b>vermefree.com.br</b></div>
<p class="sg">Equipe VermeFree · dezembro de 2026</p></div>
<div class="bt"><span class="cta lime">Siga <b>${NOVO}</b></span></div>` },

// 3 · Print do perfil novo
{ n: '03', slug: 'perfil-novo', css: pfcss + `
body{background:linear-gradient(180deg,#153c2c 0,#1e5039 55%,#153c2c 100%)}
.hd{position:absolute;top:230px;left:70px;right:70px;text-align:center;color:#fff}
.hd h1{font-size:84px;line-height:1.02}.hd h1 em{font-style:normal;color:#c0de96}
.ph{position:absolute;top:600px;left:90px;right:90px}.ph .pf-top b{font-size:38px}.ph .pf-bio{font-size:26px}.ph .pf-bio b{font-size:30px}.ph .pf-bt span{font-size:30px;padding:18px}
.st{position:absolute;right:60px;top:555px;background:#e0342b;color:#fff;font-weight:900;font-size:44px;padding:16px 30px;border-radius:20px;transform:rotate(8deg);box-shadow:0 10px 30px #0006;z-index:3}
.pf-top b{font-size:34px}
.bt{position:absolute;left:0;right:0;bottom:250px;text-align:center;color:#fff}
.bt p{font-size:40px;margin-bottom:28px;color:#d6dfd9}.bt p b{color:#fff}`,
  body: `<div class="hd"><h1 class="cap">Esse é o novo perfil oficial <em>da VermeFree</em></h1></div>
<span class="st">NOVO</span>
<div class="ph">${perfil('vermefreeoficial', { rows: 1 })}</div>
<div class="bt"><p>Mesma marca, novo endereço.</p><span class="cta lime">Siga <b>${NOVO}</b></span></div>` },

// 4 · Você ainda segue o perfil antigo?
{ n: '04', slug: 'ainda-segue-o-antigo', css: pfcss + `
body{background:#efe9d8}
.ph{position:absolute;top:470px;left:90px;right:90px;filter:saturate(.3);opacity:.75}
.hd{position:absolute;top:220px;left:70px;right:70px;text-align:center}
.hd h1{font-size:76px;line-height:1.04}.hd h1 em{font-style:normal;color:#e0342b}
.nt{position:absolute;left:60px;right:60px;top:930px;background:#ffffffee;backdrop-filter:blur(10px);border-radius:36px;padding:30px 34px;box-shadow:0 30px 70px #0004;display:flex;gap:24px;align-items:flex-start;z-index:3}
.nt .av{width:96px;height:96px;border:3px solid #c0de96}
.nt small{display:block;font-size:24px;color:#777;font-weight:700;margin-bottom:6px}
.nt b{display:block;font-size:36px;color:#111}
.nt p{font-size:34px;line-height:1.32;color:#333;margin-top:8px}.nt p em{font-style:normal;font-weight:900;color:#153c2c}
.seta{position:absolute;left:300px;top:840px;font-size:70px;z-index:4}
.bt{position:absolute;left:0;right:0;bottom:330px;text-align:center}`,
  body: `<div class="hd"><h1 class="cap">Você ainda segue o nosso <em>perfil antigo?</em></h1></div>
<div class="ph">${perfil(VELHO, { bt: 'Seguindo ▾', btcls: '', bio: 'VermeFree', grid: true })}</div>
<div class="nt"><div class="av"><img src="${LOGO}"></div><div><small>VERMEFREE · AGORA</small><b>A gente mudou de perfil 💚</b><p>Para continuar acompanhando a VermeFree, siga <em>${NOVO}</em>.</p></div></div>
<div class="bt"><span class="cta">Siga <b>${NOVO}</b></span><p class="site">Site oficial: vermefree.com.br</p></div>` },

// 5 · Endereço novo (tipográfico)
{ n: '05', slug: 'endereco-novo', css: `
body{background:#153c2c;color:#fff}
.lg{position:absolute;top:240px;left:0;right:0;text-align:center}.lg img{height:70px;filter:brightness(0) invert(1)}
.hd{position:absolute;top:380px;left:60px;right:60px;text-align:center}
.hd h1{font-size:88px;line-height:1.02}.hd h1 em{font-style:normal;color:#c0de96}
.old{position:absolute;top:760px;left:0;right:0;text-align:center;font-size:110px;color:#ffffffaa}
.old span{position:relative}.old span:after{content:'';position:absolute;left:-14px;right:-14px;top:52%;height:16px;background:#e0342b;border-radius:10px;transform:rotate(-4deg)}
.dn{position:absolute;top:920px;left:0;right:0;text-align:center;font-size:90px;color:#c0de96}
.new{position:absolute;top:1060px;left:30px;right:30px;text-align:center;background:#c0de96;color:#153c2c;border-radius:36px;padding:44px 10px;font-size:96px;box-shadow:0 0 0 10px #c0de9633,0 30px 80px #0006}
.sb{position:absolute;top:1330px;left:60px;right:60px;text-align:center;font-size:42px;color:#d6dfd9}
.bt{position:absolute;left:0;right:0;bottom:330px;text-align:center}`,
  body: `<div class="lg"><img src="${LOGO}"></div>
<div class="hd"><h1 class="cap">Novo endereço, <em>mesma VermeFree</em></h1></div>
<div class="old disp"><span>${VELHO}</span></div><div class="dn">↓</div>
<div class="new disp">${NOVO}</div>
<p class="sb">Siga ${NOVO} e não perca nada.</p>
<div class="bt"><span class="cta lime">Seguir agora <b>→</b></span><p class="site" style="color:#9fb6a8">Site oficial: vermefree.com.br</p></div>` },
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
