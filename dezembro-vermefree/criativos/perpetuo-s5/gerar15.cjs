// Perpétuo VermeFree · semana 5 (28/12 a 03/01, virada do ano) · 15 estáticos DTC, padrão da v2 aprovada da s4.
// Copy só do site e de peças aprovadas: 30 dias em 2 fases, 15 dias de Silimarina antes, 7 plantas + 1 aminoácido,
// +100 tipos, app avisa cada dose, 1 a 4x por ano, sinais (barriga inchada, gases, cansaço, vontade de doce, coceira à noite, ranger de dentes).
// Sem preço, sem oferta, sem promessa de cura. Cenas: Higgsfield gpt_image_2_6 em ia/ (fora do git).
// Uso: NODE_PATH=$(npm root -g) node gerar15.cjs [01,02]  → final/ + prova15.jpg
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const PA = u('fotos/vf-pv2-adulto.png'), PK = u('fotos/vf-pv2-kids-5a9.png'), PK2 = u('fotos/vf-pv2-kids-2a4.png'), PF = u('fotos/vf-pv2-kit-familia.png');
const LOGO = u('fotos/logo.png'), IA = n => u(`ia/${n}.png`);
const SINAIS = 'Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.';
const base = `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;color:#153c2c;background:#f3efe2}
.cap{font-family:Capra,Georgia,serif;font-weight:400}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cta{display:inline-block;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:34px;padding:20px 46px;border-radius:70px;box-shadow:0 14px 34px #3c9a2a55;white-space:nowrap}
.foot{position:absolute;left:36px;right:36px;bottom:20px;text-align:center;font-size:17px;line-height:1.3;color:#6b7b72}
.foot b{display:block;font-size:22px;color:#3e8e2e;margin-bottom:2px}
.logo{height:56px}.wl{filter:brightness(0) invert(1)}
.pill{display:inline-block;font-weight:900;font-size:24px;letter-spacing:2px;text-transform:uppercase;padding:10px 20px;border-radius:10px;background:#c6f24e;color:#153c2c}
.prod{position:absolute;filter:drop-shadow(0 24px 30px #0006)}
em{font-style:normal}
`;
const foot = (t, dark) => `<div class="foot" ${dark ? 'style="color:#b9cfc2"' : ''}><b ${dark ? 'style="color:#c0de96"' : ''}>vermefree.com.br</b>${t || ''}</div>`;

const pecas = [
// 01 · Depois da ceia (foto da ceia + chamada)
{ n: '01', slug: 'depois-da-ceia', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0d2419ee 0%,#0d2419b0 34%,#0d241900 55%,#0d2419cc 82%,#0d2419 100%)}
.hd{position:absolute;top:56px;left:60px;right:60px;color:#fff}
.hd h1{font-size:92px;line-height:.98;margin:22px 0 16px}.hd h1 em{color:#c6f24e}
.hd p{font-size:34px;line-height:1.3;color:#e3ece6;max-width:760px}
.prod{right:40px;bottom:150px;width:360px}.ct{position:absolute;left:60px;bottom:170px}`,
  body: `<img class="bg" src="${IA('ceia')}"><div class="sh"></div>
<div class="hd"><img class="logo wl" src="${LOGO}"><h1 class="cap">A ceia acabou.<br><em>O intestino lembra.</em></h1><p>Comece 2027 cuidando de quem trabalhou dobrado nas festas.</p></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Começar em janeiro →</span></div>` + foot('Protocolo natural de 30 dias em 2 fases. Não substitui a orientação do seu médico.', true) },

// 02 · Metas 2027 (caderno)
{ n: '02', slug: 'metas-2027', css: `
body{background:#e9e3d2}
.pg{position:absolute;top:60px;left:80px;right:80px;bottom:120px;background:#fffdf6;border-radius:8px;box-shadow:0 30px 60px #153c2c30;transform:rotate(-1.5deg);
 background-image:repeating-linear-gradient(#fffdf6 0 78px,#cfe0e8 78px 80px);padding:60px 70px 0 120px}
.pg:before{content:'';position:absolute;left:92px;top:0;bottom:0;width:3px;background:#f0a3a3}
.pg h1{font-size:84px;line-height:1;margin-bottom:40px;color:#153c2c}
.it{font-family:'Comic Sans MS','Segoe Print',cursive;font-size:44px;line-height:80px;color:#2b3a33;display:flex;gap:22px;align-items:center}
.it s{color:#8d958f}.bx{width:46px;height:46px;border:4px solid #2b3a33;border-radius:8px;flex:none;position:relative}
.ok .bx{background:#c6f24e}.ok .bx:after{content:'✓';position:absolute;left:5px;top:-14px;font-size:52px;font-weight:900;color:#153c2c}
.ok{font-weight:900;color:#153c2c;background:linear-gradient(transparent 55%,#c6f24e99 55%)}
.prod{right:50px;bottom:130px;width:330px;transform:rotate(6deg)}.ct{position:absolute;left:0;right:0;bottom:54px;text-align:center}`,
  body: `<div class="pg"><h1 class="cap">Metas 2027</h1>
<div class="it"><span class="bx"></span><s>Academia todo dia</s></div>
<div class="it"><span class="bx"></span><s>Parar com o doce</s></div>
<div class="it"><span class="bx"></span>Beber mais água</div>
<div class="it"><span class="bx"></span>Ler 12 livros</div>
<div class="it ok"><span class="bx"></span>Desparasitar a família</div>
<div class="it"><span class="bx"></span>Repetir em julho</div></div>
<img class="prod" src="${PF}"><div class="ct"><span class="cta">A meta mais fácil do ano →</span></div>` },

// 03 · O verme também comemorou (humor)
{ n: '03', slug: 'verme-reveillon', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#5c1f2e 0%,#5c1f2ecc 26%,#5c1f2e00 48%)}
.hd{position:absolute;top:56px;left:60px;right:60px;color:#fff;text-align:center}
.hd h1{font-size:80px;line-height:1;margin-top:16px}.hd h1 em{color:#ffd36b}
.tag{position:absolute;left:50px;bottom:200px;background:#fff;border-radius:22px;padding:22px 28px;font-size:30px;font-weight:800;line-height:1.25;box-shadow:0 18px 40px #0005;max-width:560px}
.tag small{display:block;font-weight:500;font-size:22px;color:#6b7b72;margin-top:6px}
.prod{right:30px;bottom:150px;width:330px}.ct{position:absolute;left:50px;bottom:110px}`,
  body: `<img class="bg" src="${IA('verme')}"><div class="sh"></div>
<div class="hd"><span class="pill">Feliz ano novo?</span><h1 class="cap">Ele também comemorou.<br><em>No seu intestino.</em></h1></div>
<div class="tag">Barriga inchada, gases e vontade de doce depois das festas?<small>Pode ser hora de despejar o inquilino.</small></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Hora do despejo →</span></div>` + foot('Ilustração bem-humorada. ' + SINAIS, true) },

// 04 · Retrospectiva 2026 (estilo wrapped)
{ n: '04', slug: 'retrospectiva-2026', css: `
body{background:linear-gradient(160deg,#153c2c,#0b2318)}
.hd{position:absolute;top:60px;left:70px;right:70px;color:#fff}
.hd small{font-size:26px;font-weight:800;letter-spacing:3px;color:#c6f24e}
.hd h1{font-size:78px;line-height:1;margin-top:14px}
.st{position:absolute;top:300px;left:70px;right:70px;display:grid;gap:24px}
.st div{display:flex;align-items:baseline;gap:22px;background:#ffffff10;border-radius:22px;padding:26px 30px;color:#fff;font-size:36px;font-weight:600}
.st b{font-family:Capra,serif;font-weight:400;font-size:88px;color:#c6f24e;min-width:150px}
.st .z{background:#e0342b}.st .z b{color:#fff}
.prod{right:40px;bottom:120px;width:310px}.ct{position:absolute;left:70px;bottom:150px}`,
  body: `<div class="hd"><small>SUA RETROSPECTIVA 2026</small><h1 class="cap">O ano do seu intestino</h1></div>
<div class="st"><div><b>48</b>churrascos de fim de semana</div><div><b>12</b>rodízios “só hoje”</div><div><b>3</b>ceias em dezembro</div><div class="z"><b>0</b>desparasitações</div></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Virar esse jogo →</span></div>` + foot('Números ilustrativos. Desparasitação natural de 1 a 4 vezes por ano.', true) },

// 05 · Lupa: o que não se vê
{ n: '05', slug: 'lupa-nao-se-ve', css: `
.hd{position:absolute;top:56px;left:60px;right:60px;color:#fff;text-align:center}
.hd h1{font-size:84px;line-height:1}.hd h1 em{color:#c6f24e}
.hd p{font-size:32px;color:#d7e6dc;margin-top:16px}
.ch{position:absolute;top:470px;right:44px;display:grid;gap:14px}
.ch span{background:#fff;color:#153c2c;font-weight:800;font-size:28px;padding:14px 24px;border-radius:40px;box-shadow:0 10px 24px #0005}
.ct{position:absolute;left:0;right:0;bottom:120px;text-align:center}`,
  body: `<img class="bg" src="${IA('lupa')}">
<div class="hd"><h1 class="cap">Por fora, tudo certo.<br><em>Por dentro?</em></h1><p>Muita gente tem verme e não sabe.</p></div>
<div class="ch"><span>Barriga inchada</span><span>Gases</span><span>Cansaço</span><span>Vontade de doce</span><span>Coceira à noite</span></div>
<div class="ct"><span class="cta">Ver o protocolo de 30 dias →</span></div>` + foot('Imagem ilustrativa. ' + SINAIS, true) },

// 06 · 7 plantas em volta do produto
{ n: '06', slug: 'ervas-em-volta', css: `
.hd{position:absolute;top:54px;left:60px;right:60px;color:#fff;text-align:center}
.hd h1{font-size:76px;line-height:1}.hd h1 em{color:#c6f24e}
.prod{left:50%;top:470px;width:430px;transform:translateX(-50%)}
.n{position:absolute;color:#fff;font-weight:900;font-size:26px;background:#0d2419cc;border:2px solid #c6f24e88;padding:10px 18px;border-radius:30px}
.ct{position:absolute;left:0;right:0;bottom:120px;text-align:center}`,
  body: `<img class="bg" src="${IA('ervas')}"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#0b2318f2 0%,#0b2318aa 22%,#0b231800 38%)"></div>
<div class="hd"><h1 class="cap">7 plantas + 1 aminoácido.<br><em>Zero mistério.</em></h1></div>
<span class="n" style="left:60px;top:330px">Nogueira-negra</span><span class="n" style="right:60px;top:330px">Cravo</span>
<span class="n" style="left:40px;top:620px">Orégano</span><span class="n" style="right:40px;top:640px">Absinto</span>
<span class="n" style="left:70px;top:900px">Berberis</span><span class="n" style="right:60px;top:910px">Erva-santa-maria</span>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ver a fórmula completa →</span></div>` + foot('Composição completa na página do produto. Não substitui a orientação do seu médico.', true) },

// 07 · Por que o fígado vem primeiro (órgãos)
{ n: '07', slug: 'figado-primeiro', css: `
.hd{position:absolute;top:56px;left:60px;right:60px;color:#fff}
.hd h1{font-size:74px;line-height:1.02;margin-top:16px}.hd h1 em{color:#c6f24e}
.f{position:absolute;left:50px;width:400px;background:#ffffffee;border-radius:24px;padding:22px 26px;font-size:26px;line-height:1.3;box-shadow:0 16px 34px #0006}
.f b{display:block;font-family:Capra,serif;font-weight:400;font-size:40px;color:#3e8e2e}
.ct{position:absolute;left:50px;bottom:120px}`,
  body: `<img class="bg" src="${IA('orgaos')}" style="object-position:72% 50%"><div style="position:absolute;inset:0;background:linear-gradient(180deg,#0b2318f5 0%,#0b2318cc 24%,#0b231800 40%)"></div>
<div class="hd"><span class="pill">Por que 2 fases?</span><h1 class="cap">Primeiro o fígado.<br><em>Depois, os vermes.</em></h1></div>
<div class="f" style="top:470px"><b>Fase 1 · 15 dias</b>Silimarina para preparar o fígado.</div>
<div class="f" style="top:680px"><b>Fase 2 · 15 dias</b>7 plantas + 1 aminoácido contra +100 tipos de vermes e parasitas.</div>
<div class="ct"><span class="cta">Entender o protocolo →</span></div>` + foot('Ilustração. Não substitui a orientação do seu médico.', true) },

// 08 · Volta às aulas (lancheira, Kids)
{ n: '08', slug: 'volta-as-aulas-kids', css: `
.sh{position:absolute;inset:0;background:linear-gradient(90deg,#f3efe200 30%,#f3efe2f2 50%)}
.tx{position:absolute;top:70px;right:46px;width:540px}
.tx h1{font-size:64px;line-height:1.02;margin:18px 0}.tx h1 em{color:#3e8e2e}
.tx p{font-size:30px;line-height:1.3;color:#3b5146}
.prod{right:70px;bottom:190px;width:330px}.ct{position:absolute;right:50px;bottom:110px}.foot{left:560px;right:30px}`,
  body: `<img class="bg" src="${IA('lancheira')}"><div class="sh"></div>
<div class="tx"><span class="pill">Volta às aulas</span><h1 class="cap">A lancheira volta.<br><em>A mão na boca também.</em></h1><p>Desparasitar antes das aulas é rotina de muitas famílias. Líquido, à base de plantas, de 2 a 9 anos.</p></div>
<img class="prod" src="${PK}"><div class="ct"><span class="cta">Conheça o Kids →</span></div>` + foot('Não é medicamento e não substitui o pediatra.') },

// 09 · Família na virada (Kit Família)
{ n: '09', slug: 'familia-virada-kit', css: `
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0d2419e6 0%,#0d241900 34%,#0d241900 60%,#0d2419f0 88%)}
.hd{position:absolute;top:56px;left:60px;right:60px;color:#fff}
.hd h1{font-size:82px;line-height:1}.hd h1 em{color:#c6f24e}
.prod{right:30px;bottom:130px;width:440px}
.tx{position:absolute;left:60px;bottom:220px;color:#fff;font-size:30px;line-height:1.3;max-width:520px}
.ct{position:absolute;left:60px;bottom:120px}`,
  body: `<img class="bg" src="${IA('familia')}">
<div class="sh"></div><div class="hd"><h1 class="cap">2027 começa<br><em>com a família toda.</em></h1></div>
<div class="tx">Verme passa de um para o outro. Por isso o cuidado é junto: 2 adultos + 2 crianças.</div>
<img class="prod" src="${PF}"><div class="ct"><span class="cta">Ver o Kit Família →</span></div>` + foot('Não substitui a orientação do seu médico ou do pediatra.', true) },

// 10 · Calendário de janeiro
{ n: '10', slug: 'calendario-janeiro', css: `
body{background:#f3efe2}
.hd{position:absolute;top:50px;left:60px;right:60px;text-align:center}
.hd h1{font-size:72px;line-height:1.02;margin-top:14px}.hd h1 em{color:#3e8e2e}
.cal{position:absolute;top:300px;left:60px;right:60px;background:#fff;border-radius:30px;padding:26px;box-shadow:0 24px 60px #153c2c22}
.cal h2{font-size:34px;font-weight:900;margin:0 0 14px 6px}
.g{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}
.g div{height:74px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:26px;background:#f2f0ea;color:#9aa39e}
.g .a{background:#c0de96;color:#153c2c}.g .b{background:#3e8e2e;color:#fff}.g .h{background:transparent}
.lg{display:flex;gap:26px;margin-top:18px;font-size:24px;font-weight:700}.lg i{display:inline-block;width:24px;height:24px;border-radius:6px;vertical-align:-4px;margin-right:8px}
.prod{right:40px;bottom:110px;width:300px}.ct{position:absolute;left:60px;bottom:150px}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Janeiro tem 31 dias.<br><em>O protocolo, 30.</em></h1></div>
<div class="cal"><h2>Janeiro 2027</h2><div class="g">${'<div class="h"></div>'.repeat(5)}${Array.from({ length: 31 }, (_, i) => `<div class="${i < 15 ? 'a' : i < 30 ? 'b' : ''}">${i + 1}</div>`).join('')}</div>
<div class="lg"><span><i style="background:#c0de96"></i>Fase 1 · fígado</span><span><i style="background:#3e8e2e"></i>Fase 2 · vermes</span></div></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Começar em janeiro →</span></div>` + foot('O app avisa cada dose. Não substitui a orientação do seu médico.') },

// 11 · Quiz sim/não
{ n: '11', slug: 'quiz-sim-nao', css: `
body{background:#153c2c;color:#fff}
.hd{position:absolute;top:56px;left:60px;right:60px;text-align:center}
.hd h1{font-size:70px;line-height:1.02;margin-top:16px}.hd h1 em{color:#c6f24e}
.q{position:absolute;top:310px;left:60px;right:60px;display:grid;gap:14px}
.q div{display:flex;justify-content:space-between;align-items:center;background:#ffffff12;border-radius:20px;padding:20px 26px;font-size:32px;font-weight:700}
.q span{display:flex;gap:10px}.q span i{font-style:normal;font-size:22px;font-weight:900;padding:8px 18px;border-radius:30px;border:2px solid #ffffff55}
.q span i:first-child{background:#c6f24e;color:#153c2c;border-color:#c6f24e}
.r{position:absolute;top:1010px;left:60px;right:60px;text-align:center;font-size:32px;font-weight:800;color:#c6f24e}
.ct{position:absolute;left:0;right:0;bottom:110px;text-align:center}`,
  body: `<div class="hd"><img class="logo wl" src="${LOGO}"><h1 class="cap">Responda rápido.<br><em>Sim ou não?</em></h1></div>
<div class="q">${['Barriga inchada no fim do dia', 'Gases com frequência', 'Cansaço sem motivo', 'Vontade de doce toda hora', 'Coceira à noite', 'Ranger de dentes dormindo'].map(t => `<div>${t}<span><i>SIM</i><i>NÃO</i></span></div>`).join('')}</div>
<div class="r">Marcou 2 ou mais? Vale olhar com mais atenção.</div>
<div class="ct"><span class="cta">Ver o protocolo →</span></div>` + foot(SINAIS, true) },

// 12 · Mito × verdade
{ n: '12', slug: 'mito-verdade', css: `
body{background:#f3efe2}
.hd{position:absolute;top:56px;left:60px;right:60px;text-align:center}.hd h1{font-size:76px;margin-top:14px}
.c{position:absolute;left:60px;right:60px;border-radius:28px;padding:28px 34px;font-size:34px;line-height:1.25;font-weight:700}
.c b{display:inline-block;font-size:22px;letter-spacing:3px;padding:8px 16px;border-radius:8px;margin-bottom:12px}
.m{background:#fff;color:#7a7f7c}.m b{background:#e0342b;color:#fff}.m p{text-decoration:line-through;text-decoration-color:#e0342b;text-decoration-thickness:4px}
.v{background:#153c2c;color:#fff}.v b{background:#c6f24e;color:#153c2c}
.ct{position:absolute;left:0;right:0;bottom:110px;text-align:center}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Mito ou verdade?</h1></div>
<div class="c m" style="top:250px"><b>MITO</b><p>Verme é coisa de criança.</p></div>
<div class="c v" style="top:430px"><b>VERDADE</b><p>Adulto também pega verme.</p></div>
<div class="c m" style="top:610px"><b>MITO</b><p>Desparasitar é uma vez na vida.</p></div>
<div class="c v" style="top:790px"><b>VERDADE</b><p>O ideal é de 1 a 4 vezes por ano.</p></div>
<div class="ct"><span class="cta">Comece o ano certo →</span></div>` + foot('Não substitui a orientação do seu médico.') },

// 13 · Notificação do app na tela bloqueada
{ n: '13', slug: 'notificacao-app', css: `
body{background:radial-gradient(ellipse at 50% 30%,#2a6b4c,#0b2318 70%);color:#fff}
.tm{position:absolute;top:110px;left:0;right:0;text-align:center}
.tm small{font-size:30px;font-weight:600;opacity:.85}.tm div{font-size:180px;font-weight:300;line-height:1;letter-spacing:-6px}
.nt{position:absolute;left:60px;right:60px;background:#ffffffe8;color:#153c2c;border-radius:34px;padding:24px 28px;display:flex;gap:22px;box-shadow:0 20px 50px #0006}
.nt i{width:76px;height:76px;border-radius:18px;background:#153c2c;flex:none;display:flex;align-items:center;justify-content:center}.nt i img{width:62px;filter:brightness(0) invert(1)}
.nt b{font-size:26px}.nt b span{float:right;font-weight:500;color:#7a857f;font-size:22px}.nt p{font-size:28px;line-height:1.3;margin-top:4px}
.hd{position:absolute;bottom:250px;left:60px;right:60px;text-align:center}.hd h1{font-size:64px;line-height:1.05}.hd h1 em{color:#c6f24e}
.ct{position:absolute;left:0;right:0;bottom:110px;text-align:center}`,
  body: `<div class="tm"><small>sexta-feira, 1 de janeiro</small><div>08:00</div></div>
<div class="nt" style="top:440px"><i><img src="${LOGO}"></i><div><b>VermeFree <span>agora</span></b><p>Dia 1 da Fase 1. Hora da Silimarina 💧</p></div></div>
<div class="nt" style="top:600px;opacity:.9;transform:scale(.96)"><i><img src="${LOGO}"></i><div><b>VermeFree <span>ontem</span></b><p>Amanhã começa seu protocolo. Feliz 2027!</p></div></div>
<div class="hd"><h1 class="cap">Você não precisa lembrar.<br><em>O app lembra.</em></h1></div>
<div class="ct"><span class="cta">Ver como funciona →</span></div>` + foot('Tela ilustrativa do app de acompanhamento VermeFree.', true) },

// 14 · Mural de avaliações
{ n: '14', slug: 'mural-avaliacoes', css: `
body{background:#c0de96}
.hd{position:absolute;top:54px;left:60px;right:60px;text-align:center}.hd h1{font-size:72px;line-height:1.02;margin-top:14px}
.r{position:absolute;background:#fff;border-radius:24px;padding:24px 28px;font-size:30px;line-height:1.3;font-weight:700;box-shadow:0 18px 40px #153c2c30;width:560px}
.r s{text-decoration:none;color:#f5b301;font-size:28px;display:block;margin-bottom:6px}.r small{display:block;font-size:21px;font-weight:500;color:#6b7b72;margin-top:10px}
.prod{right:30px;bottom:130px;width:330px}.ct{position:absolute;left:60px;bottom:130px}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Quem fez, conta.</h1></div>
<div class="r" style="top:260px;left:60px;transform:rotate(-2deg)"><s>★★★★★</s>“Me senti muito melhor, mais disposta e sem fome louca sem motivo.”<small>— cliente VermeFree, compra verificada</small></div>
<div class="r" style="top:520px;left:420px;transform:rotate(2deg)"><s>★★★★★</s>“Está se alimentando super bem, dormindo bem e mais ativo.”<small>— Sandra, mãe · VermeFree Kids</small></div>
<div class="r" style="top:780px;left:60px;transform:rotate(-1deg)"><s>★★★★★</s>“Tenho alergia a remédio de verme.”<small>— cliente VermeFree, compra verificada</small></div>
<img class="prod" src="${PA}"><div class="ct"><span class="cta">Ler mais avaliações →</span></div>` + foot('Avaliações reais publicadas no site (Judge.me). Resultados variam de pessoa para pessoa.') },

// 15 · Qual é o seu? (seletor de produto)
{ n: '15', slug: 'qual-e-o-seu', css: `
body{background:#f3efe2}
.hd{position:absolute;top:50px;left:60px;right:60px;text-align:center}.hd h1{font-size:76px;line-height:1.02;margin-top:14px}.hd h1 em{color:#3e8e2e}
.g{position:absolute;top:290px;left:50px;right:50px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
.g div{background:#fff;border-radius:28px;padding:20px;text-align:center;box-shadow:0 14px 34px #153c2c1c;height:390px;position:relative}
.g img{height:240px;object-fit:contain;filter:drop-shadow(0 12px 16px #153c2c33)}
.g b{display:block;font-size:34px;font-weight:900;margin-top:8px}.g span{font-size:24px;color:#5b6b62}
.g .k{background:#153c2c;color:#fff}.g .k span{color:#c0de96}
.ct{position:absolute;left:0;right:0;bottom:110px;text-align:center}`,
  body: `<div class="hd"><img class="logo" src="${LOGO}"><h1 class="cap">Qual protocolo<br><em>é o seu?</em></h1></div>
<div class="g"><div><img src="${PA}"><b>Adulto</b><span>A partir de 10 anos · 30 dias</span></div>
<div><img src="${PK2}"><b>Kids 2 a 4</b><span>Líquido, à base de plantas</span></div>
<div><img src="${PK}"><b>Kids 5 a 9</b><span>Líquido, à base de plantas</span></div>
<div class="k"><img src="${PF}"><b>Kit Família</b><span>2 adultos + 2 crianças</span></div></div>
<div class="ct"><span class="cta">Escolher o meu →</span></div>` + foot('Não substitui a orientação do seu médico ou do pediatra.') },
];

(async () => {
  const only = process.argv[2];
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    if (only && !only.split(',').includes(pc.n)) continue;
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base}${pc.css}</style></head><body>${pc.body}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(OUT, `vf-perpetuo-s5-${pc.n}-${pc.slug}.png`) });
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
  console.log('ok');
})();
