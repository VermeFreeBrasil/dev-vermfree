// Webinário semanal (terça 20h30) · 5 estáticos novos de captação, AD040–AD044 (21/12).
// Mesmo visual dos AD011–AD020 (verde escuro / lima / creme, Inter Display). Copy só das falas do Dr. William
// nos vídeos AD021–AD036 (transcrição em scratchpad live2/tr6.txt). Sem "suplemento grátis", sem promessa de cura.
// Gera 4:5 (1080x1350) em final/ e 9:16 (1080x1920) em final/9x16/.
// Uso: NODE_PATH=$(npm root -g) node gerar5-estaticos.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname;
const OUT = path.join(B, 'final'); fs.mkdirSync(path.join(OUT, '9x16'), { recursive: true });
const u = p => 'file://' + path.join(B, p);
const LOGO = u('fotos/logo.png'), DR = u('fotos/drw-foto.jpg');
const QUANDO = 'Na próxima terça-feira, às 20h30';

const base = (H, t) => `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:${H}px;overflow:hidden}
body{font-family:'Inter Display',Inter,sans-serif;position:relative;
 ${t === 'd' ? 'background:radial-gradient(ellipse 90% 60% at 30% 20%,#14503a 0,#0d3b2c 60%,#0a3024 100%);color:#fff'
   : t === 'l' ? 'background:#c6f24e;color:#0d3b2c' : 'background:#f6f4ea;color:#0d3b2c'}}
.wrap{position:absolute;inset:0;padding:${H > 1400 ? '190px' : '78px'} 72px ${H > 1400 ? '230px' : '52px'};display:flex;flex-direction:column}
.logo{height:46px;align-self:flex-start;${t === 'd' ? 'filter:brightness(0) invert(1)' : ''}}
h1{font-weight:900;letter-spacing:-2.5px;line-height:.98}
h1 em{font-style:normal;color:${t === 'd' ? '#c6f24e' : t === 'l' ? '#0d3b2c' : '#2f8a3a'}}
.sub{font-size:${H > 1400 ? 38 : 35}px;line-height:1.36;font-weight:400;color:${t === 'd' ? '#d7e6dc' : '#2b4a3c'}}
.sp{flex:1}.sp0{flex:${H > 1400 ? 1 : .35}}
${H > 1400 ? '.wrap>*:not(.sp):not(.sp0):not(.ph):not(.eg){zoom:1.08}' : ''}
.cta{align-self:flex-start;display:inline-flex;gap:22px;align-items:center;font-weight:800;font-size:38px;letter-spacing:-.5px;padding:30px 48px;border-radius:80px;
 ${t === 'l' ? 'background:#0d3b2c;color:#c6f24e' : 'background:#c6f24e;color:#0d3b2c'}}
.ft{margin-top:26px;font-size:20px;color:${t === 'd' ? '#9fbcaa' : '#4b6a5b'}}
.pill{align-self:flex-start;display:inline-flex;gap:12px;align-items:center;font-weight:800;font-size:26px;letter-spacing:1px;text-transform:uppercase;padding:12px 24px;border-radius:40px;
 ${t === 'd' ? 'background:#ffffff10;border:2px solid #c6f24e66;color:#c6f24e' : 'background:#0d3b2c;color:#c6f24e'}}
.pill i{width:14px;height:14px;border-radius:50%;background:#ff5a4e;box-shadow:0 0 0 5px #ff5a4e33}
`;
const ini = `<div class="sp0"></div>`;
const fim = (cta = 'Garanta sua vaga gratuita') => `<div class="sp"></div><span class="cta">${cta} <b>→</b></span><p class="ft">Conteúdo educativo. Não substitui consulta médica.</p>`;

const pecas = [
{ ad: 'AD040', ang: 'ROTINA', t: 'd', css: `
h1{font-size:92px;margin:44px 0 34px}
.cd{background:#fffdf5;color:#0d3b2c;border-radius:30px;box-shadow:0 30px 70px #0006;overflow:hidden}
.r{display:flex;justify-content:space-between;align-items:center;padding:30px 36px;font-size:36px;border-bottom:2px dashed #d8d4c4}
.r b{font-weight:800}.r span{font-weight:800;color:#2f8a3a}
.r.x{background:#fff3d6;border-bottom:0}.r.x span{color:#d14b3a;font-size:44px}
.sub{margin-top:34px}`,
  body: `<img class="logo" src="${LOGO}">${ini}<h1>Quando foi a última vez <em>que você tomou?</em></h1>
<div class="cd"><div class="r"><b>Seus avós</b><span>de 6 em 6 meses</span></div>
<div class="r"><b>Seu cachorro</b><span>em dia no veterinário</span></div>
<div class="r x"><b>Você, adulto</b><span>talvez nunca?</span></div></div>
<p class="sub">${QUANDO}, um médico explica por que adulto também precisa olhar para isso. Aula gratuita e ao vivo.</p>` + fim() },

{ ad: 'AD041', ang: 'COMPARACAO', t: 'l', css: `
h1{font-size:88px;margin:44px 0 40px}
.bx{display:flex;flex-direction:column;gap:22px}
.b{border-radius:26px;padding:28px 32px;background:#ffffffb3}
.b small{display:block;font-size:24px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;opacity:.75;margin-bottom:12px}
.bar{height:34px;border-radius:20px;background:#0d3b2c1f;overflow:hidden;margin-bottom:12px}
.bar i{display:block;height:100%;background:#0d3b2c;border-radius:20px}
.b p{font-size:34px;font-weight:800}
.sub{margin-top:34px}`,
  body: `<img class="logo" src="${LOGO}">${ini}<h1>O comprimido de farmácia foi feito para <em>outra coisa.</em></h1>
<div class="bx"><div class="b"><small>Vermífugo comum</small><div class="bar"><i style="width:12%"></i></div><p>age sobre 4, 5, 11… no máximo até 17 tipos</p></div>
<div class="b"><small>O corpo humano</small><div class="bar"><i style="width:100%"></i></div><p>convive com centenas: protozoários, ovos, larvas</p></div></div>
<p class="sub">${QUANDO}, um médico explica o que o comprimido não alcança. Aula gratuita e ao vivo.</p>` + fim('Quero entender por quê') },

{ ad: 'AD042', ang: 'CURIOSIDADE', t: 'd', css: `
.n{margin-top:60px;font-weight:900;font-size:218px;letter-spacing:-10px;line-height:.9;color:#c6f24e}
.n small{display:block;font-size:66px;letter-spacing:-1.5px;color:#fff;margin-top:14px}
h1{font-size:62px;letter-spacing:-1.5px;margin:44px 0 30px;line-height:1.08}
.eg{position:absolute;right:-60px;top:${'150px'};width:420px;height:420px;border-radius:50%;border:3px dashed #c6f24e55}
.eg:after{content:'';position:absolute;inset:70px;border-radius:50%;border:2px solid #c6f24e33}`,
  body: `<div class="eg"></div><img class="logo" src="${LOGO}">${ini}<div class="n">200.000<small>ovos por dia.</small></div>
<h1>É o que uma única fêmea de lombriga pode pôr dentro de quem a carrega. <em>E a pessoa não sente nada.</em></h1>
<p class="sub">${QUANDO}, um médico mostra o que quase ninguém te contou. Aula gratuita e ao vivo.</p>` + fim() },

{ ad: 'AD043', ang: 'SEM-EXPLICACAO', t: 'c', css: `
.cd{margin-top:44px;background:#fff;border-radius:28px;padding:34px 38px;box-shadow:0 26px 60px #0d3b2c22;transform:rotate(-1.5deg);position:relative}
.cd h3{font-size:24px;letter-spacing:4px;color:#6b7b72;font-weight:800;margin-bottom:16px}
.r{display:flex;justify-content:space-between;font-size:32px;padding:16px 0;border-bottom:2px dashed #e5e1d3}
.r span{font-weight:800}.r.no{color:#a5aaa6}.r.no span{color:#d14b3a}
.cd{padding-bottom:70px}.st{position:absolute;right:30px;bottom:-40px;transform:rotate(-8deg);border:6px solid #d14b3a;color:#d14b3a;font-weight:900;font-size:50px;padding:6px 24px;border-radius:14px;background:#fff}
h1{font-size:96px;margin:80px 0 26px}`,
  body: `<img class="logo" src="${LOGO}">${ini}
<div class="cd"><h3>PARASITOLÓGICO DE FEZES</h3>
<div class="r"><b>Amostra 1 · um único dia</b><span>coletada</span></div>
<div class="r no"><b>Amostra 2</b><span>não feita</span></div>
<div class="r no"><b>Amostra 3</b><span>não feita</span></div><div class="st">NEGATIVO</div></div>
<h1>Negativo não quer dizer <em>que não tem.</em></h1>
<p class="sub">A maioria dos parasitas não põe ovo todo dia. ${QUANDO}, um médico explica o que o exame de um dia não consegue ver.</p>` + fim() },

{ ad: 'AD044', ang: 'SINAIS', t: 'd', css: `
.ph{position:absolute;right:0;bottom:0;width:500px;height:100%;background:url(${DR}) 38% 0/cover no-repeat;
 -webkit-mask:linear-gradient(90deg,#0000 0,#000 40%),linear-gradient(#000 70%,#0000);-webkit-mask-composite:source-in}
h1{position:relative;font-size:78px;margin:44px 0 34px;max-width:600px}
.ws{position:relative;display:flex;flex-direction:column;gap:14px;align-items:flex-start}
.ws span{font-size:44px;font-weight:800;background:#ffffff14;border:2px solid #ffffff2a;padding:10px 22px;border-radius:16px;text-decoration:line-through;text-decoration-color:#c6f24e;text-decoration-thickness:5px}
.sub{position:relative;margin-top:34px;max-width:560px}
.cta,.ft{position:relative}`,
  body: `<div class="ph"></div><img class="logo" src="${LOGO}" style="position:relative">${ini}<h1>Ele te rouba aos poucos. <em>E você dá outro nome</em> para cada roubo.</h1>
<div class="ws"><span>estresse</span><span>ansiedade</span><span>cansaço</span><span>falta de disciplina</span></div>
<p class="sub">${QUANDO}, o Dr. William Araújo explica, sinal por sinal. Aula gratuita e ao vivo.</p>` + fim() },
];

(async () => {
  const b = await chromium.launch();
  for (const [H, dir] of [[1350, OUT], [1920, path.join(OUT, '9x16')]]) {
    const p = await (await b.newContext({ viewport: { width: 1080, height: H } })).newPage();
    for (const pc of pecas) {
      const f = path.join(OUT, 'tmp.html');
      fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base(H, pc.t)}${pc.css}</style></head><body><div class="wrap">${pc.body}</div></body></html>`);
      await p.goto('file://' + f); await p.waitForTimeout(300);
      await p.screenshot({ path: path.join(dir, `${pc.ad}_01_AULA_IMG_TOPO_${pc.ang}_N.jpg`), type: 'jpeg', quality: 92 });
    }
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close(); console.log('ok');
})();
