// Perpétuo VermeFree · semana 4 · v2 (21/12). Pedro recusou a v1 ("fracos, tudo igual").
// v2: 15 formatos diferentes de estático DTC (comparativo, antes/depois, notas, WhatsApp, post, avaliação,
// linha do tempo, busca, UGC, pet, iceberg, cupom, ingredientes, kids, médicos).
// Copy só do site (PDP Adulto/Kids, FAQ da farmacêutica, avaliações Judge.me) e do Verme Friday aprovado (+100 tipos).
// Sem preço, sem oferta de campanha, sem promessa de cura. Fundos: Higgsfield gpt_image_2_6 em ia/ (fora do git).
// Uso: NODE_PATH=$(npm root -g) node gerar15-v2.cjs  → final-v2/ + prova15-v2.jpg
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-v2'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const PA = u('fotos/vf-pv2-adulto.png'), PK = u('fotos/vf-pv2-kids-5a9.png'), PF = u('fotos/vf-pv2-kit-familia.png');
const LOGO = u('fotos/logo.png');
const SINAIS = 'Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.';
const REAL = 'Avaliação real de cliente, publicada no site (Judge.me). Resultados variam de pessoa para pessoa.';

const base = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#153c2c;background:#f3efe2}
.cap{font-family:Capra,Georgia,serif;font-weight:400}
.cta{display:inline-block;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:34px;padding:20px 46px;border-radius:70px;box-shadow:0 14px 34px #3c9a2a55;white-space:nowrap}
.foot{position:absolute;left:36px;right:36px;bottom:20px;text-align:center;font-size:17px;line-height:1.3;color:#6b7b72}
.foot b{display:block;font-size:22px;color:#3e8e2e;margin-bottom:2px}
.logo{height:56px}
.pill{display:inline-block;font-weight:900;font-size:24px;letter-spacing:2px;text-transform:uppercase;padding:10px 20px;border-radius:10px}
`;
const foot = (t, dark) => `<div class="foot" ${dark ? 'style="color:#a9c2b4"' : ''}><b ${dark ? 'style="color:#c0de96"' : ''}>vermefree.com.br</b>${t || ''}</div>`;

const pecas = [
// 01 · Comparativo tabela
{ n: '01', slug: 'comparativo-vermifugo-comum', css: `
body{background:#f3efe2}
.hd{position:absolute;top:44px;left:60px;right:60px;text-align:center}
.hd h1{font-size:76px;line-height:1.02;margin-top:18px}.hd h1 em{font-style:normal;color:#3e8e2e}
.tb{position:absolute;top:300px;left:50px;right:50px;border-radius:30px;overflow:hidden;box-shadow:0 24px 60px #153c2c26;background:#fff}
.r{display:grid;grid-template-columns:200px 1fr 1fr;font-size:27px;line-height:1.2}
.r>div{padding:20px 18px;display:flex;align-items:center;gap:10px}
.r>div:nth-child(1){font-weight:800;font-size:22px;letter-spacing:1px;text-transform:uppercase;color:#6b7b72}
.r>div:nth-child(2){background:#f6f4ef;color:#7a7f7c}
.r>div:nth-child(3){background:#153c2c;color:#fff;font-weight:700}
.r+.r>div{border-top:1.5px solid #e7e3d6}.r+.r>div:nth-child(3){border-top:1.5px solid #ffffff1f}
.h>div{font-weight:900!important;font-size:28px!important;text-transform:none!important;letter-spacing:0!important;justify-content:center}
.h>div:nth-child(2){color:#555!important}.h>div:nth-child(3){color:#c0de96!important}
.x{color:#d14b3a;font-weight:900}.v{color:#78d35b;font-weight:900}
.prod{position:absolute;right:40px;bottom:120px;width:390px;filter:drop-shadow(0 20px 30px #153c2c40)}
.ct{position:absolute;left:60px;bottom:170px}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Vermífugo comum <em>×</em> Protocolo VermeFree</h1></div>
<div class="tb">
 <div class="r h"><div></div><div>Comum</div><div>VermeFree</div></div>
 <div class="r"><div>Duração</div><div><span class="x">✕</span>Dose única ou poucos dias</div><div><span class="v">✓</span>30 dias, em 2 fases</div></div>
 <div class="r"><div>Fígado</div><div><span class="x">✕</span>Sem preparo</div><div><span class="v">✓</span>15 dias de Silimarina antes</div></div>
 <div class="r"><div>Fórmula</div><div><span class="x">✕</span>1 princípio ativo</div><div><span class="v">✓</span>7 plantas + 1 aminoácido</div></div>
 <div class="r"><div>Alcance</div><div><span class="x">✕</span>Foco em alguns tipos</div><div><span class="v">✓</span>+100 tipos de vermes e parasitas</div></div>
 <div class="r"><div>Rotina</div><div><span class="x">✕</span>Você que se lembra</div><div><span class="v">✓</span>App avisa cada dose</div></div>
</div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ver a diferença →</span></div>` + foot('Comparação de formato do protocolo. Não substitui a orientação do seu médico.') },

// 02 · Antes e depois (foto split + relatos reais)
{ n: '02', slug: 'antes-depois', css: `
body{background:#000}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0d281dee 0,#0d281d99 20%,#0000 36%,#0000 58%,#0d281dcc 74%,#0d281d 86%)}
.hd{position:absolute;top:40px;left:50px;right:50px;text-align:center;color:#fff}
.hd h1{font-size:72px;line-height:1.02}.hd h1 em{font-style:normal;color:#c0de96}
.tag{position:absolute;top:290px;font-weight:900;font-size:30px;letter-spacing:4px;padding:10px 22px;border-radius:12px}
.t1{left:40px;background:#fff;color:#7a2d22}.t2{right:40px;background:#5ebc43;color:#fff}
.bx{position:absolute;bottom:250px;width:470px;border-radius:24px;padding:24px 26px;font-size:27px;line-height:1.25}
.b1{left:36px;background:#ffffffee;color:#4a3b36}.b2{right:36px;background:#153c2cf0;color:#fff;border:2px solid #5ebc43}
.bx small{display:block;margin-top:10px;font-size:20px;font-weight:800;opacity:.8}
.ct{position:absolute;left:0;right:0;bottom:120px;text-align:center}`,
  body: `<img class="bg" src="${u('ia/bg1.png')}"><div class="sh"></div>
<div class="hd"><h1 class="cap">Antes e depois<br><em>dos 30 dias.</em></h1></div>
<span class="tag t1">ANTES</span><span class="tag t2">DEPOIS*</span>
<div class="bx b1">Barriga estufada no fim da tarde, cansaço e vontade de doce toda hora.</div>
<div class="bx b2">“Me senti muito melhor, mais disposta e sem fome louca sem motivo.”<small>— cliente VermeFree, compra verificada</small></div>
<div class="ct"><span class="cta">Comece seus 30 dias →</span></div>` + foot('*Relato real publicado no site (Judge.me). Resultados variam de pessoa para pessoa. Imagem ilustrativa.', true) },

// 03 · Notas do celular
{ n: '03', slug: 'notas-achava-normal', css: `
body{background:#fbfaf6}
.bar{height:120px;padding:56px 44px 0;display:flex;justify-content:space-between;color:#e0a100;font-size:34px;font-weight:600}
.nt{padding:10px 64px 0}
.dt{text-align:center;color:#9a9a9a;font-size:24px;margin-bottom:24px}
.nt h1{font-size:70px;font-weight:900;letter-spacing:-1px;color:#1c1c1c;margin-bottom:26px}
.nt li{list-style:none;font-size:46px;line-height:1.25;color:#2a2a2a;margin:0 0 30px 0;display:flex;gap:18px}
.nt li i{font-style:normal;flex:0 0 auto}
.nt s{text-decoration-color:#d14b3a;text-decoration-thickness:4px}
.hl{margin-top:40px;font-size:56px;font-weight:900;color:#1c1c1c}
.hl span{background:linear-gradient(180deg,#0000 55%,#c0de96 55%)}
.ok{margin-top:24px;font-size:38px;line-height:1.3;color:#2a2a2a}
.prod{position:absolute;right:30px;bottom:96px;width:330px;filter:drop-shadow(0 18px 26px #0003)}
.ct{position:absolute;left:64px;bottom:150px}`,
  body: `<div class="bar"><span>‹ Notas</span><span>⋯</span></div>
<div class="nt"><p class="dt">21 de dezembro · 07:42</p>
<h1>Coisas que eu achava normal 🙃</h1>
<ul>
<li><i>☐</i><s>barriga estufada todo fim de tarde</s></li>
<li><i>☐</i><s>doce depois de TODA refeição</s></li>
<li><i>☐</i><s>dormir 8h e acordar cansada</s></li>
<li><i>☐</i><s>última desparasitação: nem lembro</s></li>
</ul>
<p class="hl"><span>→ podia ser verme.</span></p>
<p class="ok">✅ comecei o protocolo VermeFree<br>30 dias · 7 plantas · o app avisa</p></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Conheça o protocolo →</span></div>` + foot(SINAIS) },

// 04 · Conversa no WhatsApp
{ n: '04', slug: 'whatsapp-amiga', css: `
body{background:#e9dfd3}
.tp{height:150px;background:#0f5b4c;color:#fff;display:flex;align-items:flex-end;gap:20px;padding:0 34px 24px}
.av{width:76px;height:76px;border-radius:50%;background:#c0de96;display:flex;align-items:center;justify-content:center;font-size:40px}
.tp b{display:block;font-size:36px}.tp small{font-size:24px;opacity:.8}
.ch{padding:30px 34px;display:flex;flex-direction:column;gap:16px}
.m{max-width:760px;font-size:33px;line-height:1.28;padding:18px 24px 26px;border-radius:22px;position:relative;box-shadow:0 2px 2px #0001}
.m small{position:absolute;right:16px;bottom:6px;font-size:18px;color:#8a8a8a}
.l{align-self:flex-start;background:#fff;border-top-left-radius:4px}
.r{align-self:flex-end;background:#d9fdd3;border-top-right-radius:4px}
.lk{align-self:flex-end;background:#d9fdd3;border-radius:22px;border-top-right-radius:4px;padding:12px;width:620px}
.lk div{background:#c9eec3;border-radius:14px;padding:16px 20px;display:flex;gap:18px;align-items:center}
.lk img{width:150px}.lk b{font-size:28px;display:block}.lk span{font-size:22px;color:#3e6b4f}`,
  body: `<div class="tp"><div class="av">🌸</div><div><b>Amiga 💚</b><small>online</small></div></div>
<div class="ch">
<div class="m l">amiga, tô com uma vontade de doce que não passa 😩 e a barriga sempre inchada<small>19:02</small></div>
<div class="m r">já fez desparasitação esse ano?<small>19:03 ✓✓</small></div>
<div class="m l">isso não é coisa de criança?? 😂<small>19:03</small></div>
<div class="m r">adulto também pega. o certo é de 1 a 4x por ano<small>19:04 ✓✓</small></div>
<div class="m r">fiz o da VermeFree: 30 dias, tudo natural. primeiro prepara o fígado, e o app avisa a hora de cada dose<small>19:04 ✓✓</small></div>
<div class="lk"><div><img src="${PA}"><p><b>Protocolo de Desparasitação Natural</b><span>vermefree.com.br</span></p></div></div>
<div class="m l">me manda que eu vou fazer 🙌<small>19:05</small></div>
</div>` + foot(SINAIS) },

// 05 · Post estilo X
{ n: '05', slug: 'post-ninguem-te-contou', css: `
body{background:radial-gradient(ellipse 90% 70% at 50% 30%,#1e5039 0,#153c2c 55%,#0d281d 100%)}
.cd{position:absolute;top:70px;left:60px;right:60px;background:#fff;border-radius:34px;padding:44px 50px;box-shadow:0 30px 70px #0007}
.u{display:flex;align-items:center;gap:18px;margin-bottom:26px}
.u .a{width:84px;height:84px;border-radius:50%;background:#f3efe2;display:flex;align-items:center;justify-content:center;overflow:hidden}
.u .a img{width:74px}
.u b{font-size:32px;display:block;color:#111}.u span{font-size:26px;color:#666}
.tx{font-size:48px;line-height:1.3;color:#111}
.tx p{margin-bottom:16px}
.tx li{list-style:none;margin:0 0 10px}
.me{margin-top:22px;font-size:24px;color:#777;border-top:1px solid #eee;padding-top:18px}
.prod{position:absolute;right:50px;bottom:96px;width:420px;filter:drop-shadow(0 22px 30px #0009)}
.ct{position:absolute;left:60px;bottom:160px}`,
  body: `<div class="cd"><div class="u"><div class="a"><img src="${LOGO}"></div><div><b>VermeFree ✔</b><span>@vermefree</span></div></div>
<div class="tx"><p>ninguém te contou, mas:</p><ul>
<li>— adulto também pega verme</li>
<li>— desparasitar é de 1 a 4x por ano</li>
<li>— dá pra fazer com plantas, em 30 dias</li>
<li>— e o fígado vem primeiro</li></ul>
<p>salva pra não esquecer 🌿</p></div>
<div class="me">07:30 · 21 dez 2026</div></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Conheça o protocolo →</span></div>` + foot('', true) },

// 06 · Avaliação: alergia a remédio de verme
{ n: '06', slug: 'avaliacao-alergia', css: `
body{background:#f3efe2}
.hd{position:absolute;top:60px;left:60px;right:60px}
.hd .pill{background:#153c2c;color:#c0de96}
.hd h1{font-size:82px;line-height:1.02;margin-top:24px}.hd h1 em{font-style:normal;color:#3e8e2e}
.rv{position:absolute;top:400px;left:60px;right:60px;background:#fff;border-radius:30px;padding:38px 44px;box-shadow:0 24px 60px #153c2c22}
.rv .s{color:#f5b301;font-size:40px;letter-spacing:4px}
.rv .n{font-size:26px;font-weight:800;margin:8px 0 16px}.rv .n span{color:#3e8e2e;font-weight:700;margin-left:10px}
.rv p{font-size:38px;line-height:1.36;color:#2d3a33}
.rv mark{background:#dff0c9;color:inherit;padding:0 4px}
.prod{position:absolute;right:40px;bottom:96px;width:330px;filter:drop-shadow(0 18px 26px #153c2c40)}
.ct{position:absolute;left:60px;bottom:160px}`,
  body: `<div class="hd"><span class="pill">Quem fez, conta</span><h1 class="cap">“Tenho alergia a<br>remédio de verme.<em>”</em></h1></div>
<div class="rv"><div class="s">★★★★★</div><div class="n">Angela B. <span>✓ compra verificada</span></div>
<p>“…não podia tomar nenhum, até que comecei a seguir o Dr. William e conheci a VermeFree com seu protocolo natural. <mark>Agora posso desparasitar sem medo.</mark> Sinto muito mais vitalidade e leveza no corpo.”</p></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ver o protocolo natural →</span></div>` + foot(REAL + ' Tem alergia ou usa remédio contínuo? Fale com seu médico antes.') },

// 07 · Linha do tempo 30 dias
{ n: '07', slug: 'linha-do-tempo-30-dias', css: `
body{background:radial-gradient(ellipse 90% 70% at 50% 25%,#1e5039 0,#153c2c 55%,#0d281d 100%);color:#fff}
.hd{position:absolute;top:56px;left:60px;right:60px}
.hd h1{font-size:78px;line-height:1.02}.hd h1 em{font-style:normal;color:#c0de96}
.tl{position:absolute;top:330px;left:80px;width:560px}
.tl:before{content:'';position:absolute;left:23px;top:20px;bottom:40px;width:4px;background:linear-gradient(#5ebc43,#c0de96)}
.st{position:relative;padding-left:76px;margin-bottom:40px}
.st:before{content:'';position:absolute;left:8px;top:8px;width:34px;height:34px;border-radius:50%;background:#5ebc43;border:5px solid #153c2c;box-shadow:0 0 0 3px #5ebc43}
.st.m:before{background:#0d281d;box-shadow:0 0 0 3px #c0de96}
.st b{display:block;font-size:26px;letter-spacing:2px;color:#c0de96;text-transform:uppercase}
.st p{font-size:34px;line-height:1.25;margin-top:6px}
.ph{position:absolute;right:56px;top:350px;width:330px;height:440px;border-radius:52px;background:#0b1f16;border:10px solid #2a4a3a;padding:60px 20px 20px;box-shadow:0 30px 60px #0008}
.no{background:#ffffffee;color:#153c2c;border-radius:22px;padding:18px;font-size:22px;line-height:1.3;margin-bottom:14px}
.no b{display:block;font-size:19px;color:#3e8e2e;letter-spacing:1px;margin-bottom:4px}
.prod{position:absolute;right:60px;bottom:110px;width:340px;filter:drop-shadow(0 18px 26px #0009)}
.ct{position:absolute;left:80px;bottom:150px}`,
  body: `<div class="hd"><h1 class="cap">Seus próximos 30 dias,<br><em>dia por dia.</em></h1></div>
<div class="tl">
<div class="st"><b>Dia 1</b><p>Fase 1: Silimarina prepara o fígado</p></div>
<div class="st m"><b>Dia 16 · 🌑 lua nova</b><p>Fase 2: Tintura + Orégano + Ornitina</p></div>
<div class="st"><b>Dia 30</b><p>Protocolo completo ✓</p></div>
</div>
<div class="ph"><div class="no"><b>VERMEFREE · AGORA</b>Hora da tintura: 3 ml em um pouco de água, antes do almoço.</div>
<div class="no"><b>VERMEFREE · 22:00</b>Ornitina: 1 cápsula, 30 min antes de deitar.</div></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Comece na lua nova →</span></div>` + foot('', true) },

// 08 · Busca
{ n: '08', slug: 'busca-verme-em-adulto', css: `
body{background:#fff}
.hd{position:absolute;top:70px;left:60px;right:60px;text-align:center}
.hd h1{font-size:74px;line-height:1.04}
.sb{position:absolute;top:380px;left:70px;right:70px;border-radius:40px;box-shadow:0 10px 40px #0002;border:1px solid #e4e4e4;overflow:hidden;background:#fff}
.q{display:flex;align-items:center;gap:22px;padding:30px 36px;font-size:40px;color:#202124;border-bottom:1px solid #eee}
.q i{font-style:normal;color:#888}.q .cur{display:inline-block;width:3px;height:42px;background:#202124;margin-left:2px;vertical-align:middle}
.sg{padding:22px 36px;font-size:36px;color:#202124;display:flex;gap:22px;align-items:center}
.sg i{font-style:normal;color:#9aa0a6}.sg b{font-weight:800}
.an{position:absolute;top:940px;left:70px;right:470px;font-size:46px;line-height:1.15}
.an em{font-style:normal;color:#3e8e2e}
.prod{position:absolute;right:50px;bottom:110px;width:380px;filter:drop-shadow(0 20px 30px #153c2c40)}
.ct{position:absolute;left:70px;bottom:150px}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}" style="margin-bottom:22px"><h1 class="cap">Já pesquisou isso<br>de madrugada?</h1></div>
<div class="sb"><div class="q"><i>🔍</i><span>verme em adulto<span class="cur"></span></span></div>
<div class="sg"><i>🔍</i><span>verme em adulto <b>sintomas</b></span></div>
<div class="sg"><i>🔍</i><span>verme em adulto <b>dá vontade de doce?</b></span></div>
<div class="sg"><i>🔍</i><span>verme em adulto <b>barriga inchada</b></span></div>
<div class="sg"><i>🔍</i><span>verme em adulto <b>tratamento natural</b></span></div></div>
<p class="an cap">A resposta pode <em>começar no intestino.</em></p>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Conheça o protocolo →</span></div>` + foot(SINAIS) },

// 09 · UGC bancada com post-it
{ n: '09', slug: 'rotina-post-it', css: `
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pn{position:absolute;left:0;right:0;bottom:0;height:420px;background:#f3efe2;border-radius:40px 40px 0 0}
.hd{position:absolute;left:60px;right:60px;top:960px}
.hd h1{font-size:64px;line-height:1.0;color:#153c2c}
.hd p{margin-top:12px;font-size:32px;line-height:1.3;color:#33463b;font-weight:700}
.prod{position:absolute;right:40px;top:560px;width:440px;filter:drop-shadow(0 26px 30px #0006)}
.ct{position:absolute;right:60px;bottom:70px}
.foot{text-align:left}`,
  body: `<img class="bg" src="${u('ia/bg2.png')}"><div class="pn"></div><img class="prod" src="${PA}">
<div class="hd"><h1 class="cap">A desparasitação mais fácil do ano.</h1><p>3 ml antes do café. O app lembra do resto.</p></div>
<div class="ct"><span class="cta">Quero começar →</span></div>` + foot('') },

// 10 · Pet
{ n: '10', slug: 'pet-e-voce', css: `
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#f6f1e8f2 0,#f6f1e8cc 26%,#0000 44%,#0000 66%,#153c2ccc 82%,#153c2c 92%)}
.hd{position:absolute;top:56px;left:60px;right:60px}
.hd h1{font-size:80px;line-height:1.02}.hd h1 em{font-style:normal;color:#d14b3a}
.hd p{margin-top:16px;font-size:34px;line-height:1.3;color:#33463b;max-width:820px}
.ck{position:absolute;left:50px;top:520px;background:#fff;border-radius:24px;padding:22px 28px;font-size:30px;line-height:1.6;box-shadow:0 18px 40px #0003}
.ck b{color:#3e8e2e}.ck s{color:#d14b3a}
.prod{position:absolute;right:20px;bottom:130px;width:420px;filter:drop-shadow(0 24px 30px #0008)}
.ct{position:absolute;left:50px;bottom:150px}`,
  body: `<img class="bg" src="${u('ia/bg3.png')}"><div class="sh"></div>
<div class="hd"><h1 class="cap">Ele toma vermífugo<br>em dia. <em>E você?</em></h1><p>Quem divide a casa com pet também entra na rotina: de 1 a 4 vezes por ano.</p></div>
<div class="ck">🐶 Pet: <b>em dia ✓</b><br>👩 Você: <s>nem lembra</s><br>👧 Crianças: <s>???</s></div>
<img class="prod" src="${PF}"><div class="ct"><span class="cta">Ver o Kit Família →</span></div>` + foot('', true) },

// 11 · Iceberg
{ n: '11', slug: 'iceberg', css: `
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hd{position:absolute;top:50px;left:60px;right:60px;text-align:center;color:#fff}
.hd h1{font-size:70px;line-height:1.02;text-shadow:0 4px 30px #0006}.hd h1 em{font-style:normal;color:#c0de96}
.lb{position:absolute;background:#ffffffee;color:#153c2c;border-radius:18px;padding:14px 20px;font-size:26px;font-weight:800;line-height:1.3}
.l1{right:40px;top:345px}
.l2{left:40px;top:640px;background:#153c2cee;color:#fff;border:2px solid #c0de96}
.prod{position:absolute;right:30px;bottom:120px;width:340px;filter:drop-shadow(0 20px 30px #000a)}
.ct{position:absolute;left:50px;bottom:150px}`,
  body: `<img class="bg" src="${u('ia/bg4.png')}">
<div class="hd"><h1 class="cap">Inchaço e cansaço<br>são só a ponta.</h1></div>
<div class="lb l1">o que você sente:<br>barriga inchada · cansaço<br>vontade de doce</div>
<div class="lb l2">o que pode estar<br>acontecendo lá dentro</div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Cuide de dentro →</span></div>` + foot(SINAIS, true) },

// 12 · Cupom fiscal
{ n: '12', slug: 'cupom-o-que-vem', css: `
body{background:#153c2c}
.hd{position:absolute;top:50px;left:60px;right:60px;color:#fff}
.hd h1{font-size:70px;line-height:1.02}.hd h1 em{font-style:normal;color:#c0de96}
.rc{position:absolute;top:250px;left:70px;width:640px;background:#fffdf7;padding:40px 40px 60px;font-family:'DejaVu Sans Mono',monospace;color:#222;font-size:25px;line-height:1.55;transform:rotate(-2deg);box-shadow:0 30px 60px #0008;
 -webkit-mask:linear-gradient(#000 0 0) top/100% calc(100% - 20px) no-repeat,radial-gradient(circle 12px at 50% 100%,#0000 98%,#000) bottom/28px 21px repeat-x}
.rc h2{text-align:center;font-size:30px;letter-spacing:2px}
.rc .c{text-align:center;color:#666;font-size:21px}
.rc hr{border:0;border-top:2px dashed #999;margin:16px 0}
.it{display:flex;justify-content:space-between;gap:10px}.it span:last-child{white-space:nowrap}
.tt{font-weight:700;font-size:28px}
.bc{margin-top:18px;height:60px;background:repeating-linear-gradient(90deg,#222 0 3px,#fff 3px 6px,#222 6px 7px,#fff 7px 11px)}
.prod{position:absolute;right:20px;top:640px;width:380px;filter:drop-shadow(0 24px 30px #000a)}
.ct{position:absolute;right:50px;bottom:150px}`,
  body: `<div class="hd"><h1 class="cap">O que vem no seu<br><em>protocolo.</em></h1></div>
<div class="rc"><h2>VERMEFREE</h2><p class="c">protocolo adulto · 30 dias</p><hr>
<div class="it"><span>Tintura 150ml (5 plantas)</span><span>1 un</span></div>
<div class="it"><span>Óleo de Orégano 200mg</span><span>1 un</span></div>
<div class="it"><span>Ornitina 550mg</span><span>1 un</span></div>
<div class="it"><span>Silimarina 200mg</span><span>1 un</span></div><hr>
<div class="it"><span>App com calendário</span><span>INCLUSO</span></div>
<div class="it"><span>Lembrete de cada dose</span><span>INCLUSO</span></div>
<div class="it"><span>Farmacêutica no WhatsApp</span><span>INCLUSO</span></div>
<div class="it"><span>Garantia de 7 dias</span><span>INCLUSO</span></div>
<div class="it"><span>Metais pesados</span><span>0</span></div><hr>
<div class="it tt"><span>TOTAL</span><span>30 dias de cuidado</span></div>
<div class="bc"></div></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Montar o meu →</span></div>` + foot('', true) },

// 13 · Ingredientes em volta do produto
{ n: '13', slug: 'ingredientes', css: `
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hd{position:absolute;top:300px;left:300px;right:300px;text-align:center}
.hd h1{font-size:60px;line-height:1.02;background:#f6f3ecee;border-radius:24px;padding:16px 10px}.hd h1 em{font-style:normal;color:#3e8e2e}
.tg{position:absolute;background:#153c2c;color:#fff;font-weight:800;font-size:22px;padding:8px 14px;border-radius:10px;white-space:nowrap}
.tg i{display:block;font-style:italic;font-weight:500;font-size:16px;color:#c0de96}
.prod{position:absolute;left:50%;transform:translateX(-50%);top:560px;width:470px;filter:drop-shadow(0 26px 30px #153c2c55)}
.ct{position:absolute;left:0;right:0;bottom:120px;text-align:center}`,
  body: `<img class="bg" src="${u('ia/bg6.png')}">
<div class="hd"><h1 class="cap">7 plantas.<br><em>Nada escondido.</em></h1></div>
<span class="tg" style="left:250px;top:250px">Nogueira Negra<i>Juglans nigra</i></span>
<span class="tg" style="left:470px;top:200px">Cravo<i>Syzygium aromaticum</i></span>
<span class="tg" style="right:40px;top:370px">Erva-Santa-Maria<i>Chenopodium</i></span>
<span class="tg" style="left:40px;top:470px">Absinto<i>Artemisia absinthium</i></span>
<span class="tg" style="right:40px;top:810px">Berberis<i>Berberis vulgaris</i></span>
<span class="tg" style="left:40px;top:930px">Orégano<i>70% carvacrol</i></span>
<span class="tg" style="right:60px;top:1110px">Cardo Mariano<i>Silimarina</i></span>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ver a fórmula →</span></div>` + foot('') },

// 14 · Kids (relato real de mãe)
{ n: '14', slug: 'kids-relato-mae', css: `
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0000 0,#0000 40%,#153c2cdd 60%,#153c2c 72%)}
.q{position:absolute;left:56px;right:56px;top:800px;color:#fff}
.q .s{color:#f5b301;font-size:34px;letter-spacing:4px}
.q h1{font-size:54px;line-height:1.08;margin-top:10px}
.q small{display:block;margin-top:14px;font-size:24px;font-weight:700;color:#c0de96}
.prod{position:absolute;right:30px;top:560px;width:330px;filter:drop-shadow(0 24px 30px #0008)}
.ct{position:absolute;left:56px;bottom:120px}`,
  body: `<img class="bg" src="${u('ia/bg5.png')}"><div class="sh"></div><img class="prod" src="${PK}">
<div class="q"><div class="s">★★★★★</div><h1 class="cap">“Está se alimentando super bem, dormindo bem e mais ativo.”</h1><small>— Sandra, mãe · comprou VermeFree Kids 5 a 9</small></div>
<div class="ct"><span class="cta">Conheça o Kids →</span></div>` + foot('Relato real publicado no site (Judge.me). Resultados variam. Não é medicamento e não substitui o pediatra. Imagem ilustrativa.', true) },

// 15 · Profissionais que indicam
{ n: '15', slug: 'medicos-indicam', css: `
body{background:#f3efe2}
.hd{position:absolute;top:56px;left:60px;right:60px;text-align:center}
.hd h1{font-size:68px;line-height:1.04;margin-top:18px}.hd h1 em{font-style:normal;color:#3e8e2e}
.qt{position:absolute;top:340px;left:60px;right:60px;background:#153c2c;color:#fff;border-radius:28px;padding:30px 36px;font-size:30px;line-height:1.35}
.qt b{display:block;margin-top:12px;font-size:24px;color:#c0de96}
.gr{position:absolute;top:610px;left:60px;right:430px;display:grid;grid-template-columns:1fr;gap:14px}
.gr div{background:#fff;border-radius:18px;padding:16px 20px;font-size:24px;font-weight:800;box-shadow:0 8px 20px #153c2c14}
.gr span{display:block;font-weight:500;font-size:20px;color:#5b6b62}
.prod{position:absolute;right:30px;top:700px;width:390px;filter:drop-shadow(0 20px 30px #153c2c44)}
.ct{position:absolute;left:0;right:0;bottom:110px;text-align:center}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Médicos e dentistas de<br><em>4 estados</em> indicam.</h1></div>
<div class="qt">“Desparasitação feita com critério faz diferença na rotina do paciente, e é isso que encontro na VermeFree.”<b>Dr. Thiago Barbosa Gonçalves · CRM-ES 16.079</b></div>
<div class="gr">
<div>Dr. William Araújo<span>Curadoria científica · CRM-MG 76.962</span></div>
<div>Dra. Giovanna Eller<span>Nutróloga · CRM-ES 20.998</span></div>
<div>Dr. Robson Araújo<span>Saúde integrativa · CRM-MG 93.787</span></div>
<div>Dra. Raquel Cembranelli<span>Cirurgiã-dentista · CRO-SP 83.705</span></div>
</div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ver o protocolo →</span></div>` + foot('Profissionais que conhecem o protocolo VermeFree. Não substitui a orientação do seu médico.') },
];

(async () => {
  const only = process.argv[2];
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    if (only && !only.split(',').includes(pc.n)) continue;
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base}${pc.css}</style></head><body>${pc.body}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(OUT, `vf-perpetuo-s4-${pc.n}-${pc.slug}.png`) });
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
  console.log('ok');
})();
