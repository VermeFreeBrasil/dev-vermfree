// Webinário semanal · AD040–AD044 v2 (21/12). A v1 (gerar5-estaticos.cjs) foi recusada pelo Pedro ("não gostei de nada").
// Escolha dele: imagem forte. Cena gerada no Higgsfield (gpt_image_2_6, 9:16) em ia/ (fora do git), título grande
// em caixa alta, pouco texto. Copy das falas do Dr. William, sem "suplemento grátis", sem promessa de cura.
// Gera 4:5 (1080x1350, recorte do meio da cena) em final/ e 9:16 (1080x1920) em final/9x16/.
// Uso: NODE_PATH=$(npm root -g) node gerar5-v2.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname;
const OUT = path.join(B, 'final'); fs.mkdirSync(path.join(OUT, '9x16'), { recursive: true });
const u = p => 'file://' + path.join(B, p);
const LOGO = u('fotos/logo.png'), DR = u('fotos/drw-foto.jpg');

const pecas = [
  { ad: 'AD040', ang: 'ROTINA', bg: 'ia/w5.png', pos: '50% 55%',
    h: 'Ele toma<br>em dia.<br><em>E você?</em>',
    s: 'Seus avós tomavam de 6 em 6 meses. Você, adulto, quando foi a última vez?' },
  { ad: 'AD041', ang: 'COMPARACAO', bg: 'ia/w2.png', pos: '50% 50%', pos4: '50% 82%',
    h: '1 comprimido.<br><em>Centenas<br>de tipos.</em>',
    s: 'O vermífugo de farmácia age sobre alguns tipos. O corpo convive com centenas.' },
  { ad: 'AD042', ang: 'CURIOSIDADE', bg: 'ia/w1.png', pos: '50% 50%',
    h: '200 mil ovos<br><em>por dia.</em>',
    s: 'É o que uma única lombriga pode pôr dentro de quem a carrega. E a pessoa não sente nada.' },
  { ad: 'AD043', ang: 'SEM-EXPLICACAO', bg: 'ia/w3.png', pos: '50% 50%', pos4: '50% 100%',
    h: 'Negativo não<br>quer dizer<br><em>que não tem.</em>',
    s: 'O exame comum olha a amostra de um único dia. E a maioria dos parasitas não põe ovo todo dia.' },
  { ad: 'AD044', ang: 'SINAIS', bg: 'ia/w4.png', pos: '50% 50%',
    h: 'Ele te rouba<br><em>aos poucos.</em>',
    s: 'Energia, sono, ferro. E você chama de estresse, cansaço, falta de disciplina.' },
];

const css = (H, pc) => `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:${H}px;overflow:hidden}
body{font-family:'Inter Display',Inter,sans-serif;color:#fff;background:#0a3024 url(${u(pc.bg)}) ${H < 1400 && pc.pos4 ? pc.pos4 : pc.pos}/cover no-repeat;position:relative}
.sh{position:absolute;inset:0;background:linear-gradient(180deg,#0a3024f2 0,#0a3024d9 ${H > 1400 ? 24 : 22}%,#0a302400 ${H > 1400 ? 40 : 42}%,#0a302400 ${H > 1400 ? 56 : 50}%,#0a3024e6 ${H > 1400 ? 70 : 68}%,#0a3024 100%)}
.top{position:absolute;left:64px;right:64px;top:${H > 1400 ? 170 : 54}px}
.row{display:flex;justify-content:space-between;align-items:center;margin-bottom:28px}
.logo{height:50px;filter:brightness(0) invert(1)}
.pill{display:inline-flex;gap:12px;align-items:center;font-weight:800;font-size:24px;letter-spacing:1px;text-transform:uppercase;padding:12px 22px;border-radius:40px;background:#c6f24e;color:#0a3024}
.pill i{width:13px;height:13px;border-radius:50%;background:#e0342b;box-shadow:0 0 0 5px #e0342b33}
h1{font-weight:900;text-transform:uppercase;letter-spacing:-3px;line-height:.92;font-size:${H > 1400 ? 128 : 112}px;text-shadow:0 6px 30px #0007}
h1 em{font-style:normal;color:#c6f24e}
.bot{position:absolute;left:64px;right:64px;bottom:${H > 1400 ? 210 : 44}px}
.bot p{font-size:${H > 1400 ? 38 : 34}px;line-height:1.3;margin-bottom:28px;max-width:900px;text-shadow:0 2px 12px #0008}
.bot p b{color:#c6f24e}
.dr{display:inline-flex;align-items:center;gap:22px;margin-bottom:24px;background:#0a3024e6;border:2px solid #c6f24e55;border-radius:100px;padding:12px 40px 12px 12px;box-shadow:0 14px 40px #0007}
.dr i{width:${H > 1400 ? 150 : 128}px;height:${H > 1400 ? 150 : 128}px;border-radius:50%;background:url(${DR}) 52% 12%/190% auto no-repeat;border:4px solid #c6f24e;box-shadow:0 10px 30px #0008;flex:0 0 auto}
.dr b{display:block;font-size:${H > 1400 ? 44 : 38}px;font-weight:900;letter-spacing:-.5px}.dr span{font-size:${H > 1400 ? 25 : 23}px;letter-spacing:.5px;color:#c6f24e;font-weight:700}
.cta{display:inline-flex;gap:22px;align-items:center;font-weight:800;font-size:38px;padding:28px 46px;border-radius:80px;background:#c6f24e;color:#0a3024;box-shadow:0 16px 40px #0006}
.ft{margin-top:22px;font-size:20px;color:#b8cec1}
`;
const html = pc => `<div class="sh"></div>
<div class="top"><div class="row"><img class="logo" src="${LOGO}"><span class="pill"><i></i>Aula gratuita · terça 20h30</span></div><h1>${pc.h}</h1></div>
<div class="bot"><div class="dr"><i></i><div><span>AULA AO VIVO COM</span><b>Dr. William Araújo</b><span style="color:#b8cec1;font-weight:500">Médico · CRM-MG 76.962</span></div></div><p>${pc.s} <b>Na próxima terça, às 20h30, ele explica ao vivo.</b></p><span class="cta">Garanta sua vaga gratuita <b>→</b></span><p class="ft">Conteúdo educativo. Não substitui consulta médica.</p></div>`;

(async () => {
  const b = await chromium.launch();
  for (const [H, dir] of [[1350, OUT], [1920, path.join(OUT, '9x16')]]) {
    const p = await (await b.newContext({ viewport: { width: 1080, height: H } })).newPage();
    for (const pc of pecas) {
      const f = path.join(OUT, 'tmp.html');
      fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css(H, pc)}</style></head><body>${html(pc)}</body></html>`);
      await p.goto('file://' + f); await p.waitForTimeout(300);
      await p.screenshot({ path: path.join(dir, `${pc.ad}_01_AULA_IMG_TOPO_${pc.ang}_N.jpg`), type: 'jpeg', quality: 92 });
    }
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close(); console.log('ok');
})();
