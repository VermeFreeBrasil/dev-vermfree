// Perpétuo VermeFree · 30 estáticos de DOR (15 Adulto/Família + 15 Kids), 4:5 1080x1350.
// Pedido do Pedro 15/12: referências de concorrente (só como inspiração de abordagem, nada copiado), bater forte na dor,
// chamar atenção (intestino com vermes, comidas que carregam parasitas). Sem preço, sem oferta de campanha, sem promessa de cura:
// sinais sempre com "pode/podem" e rodapé de várias causas. Fotos geradas no Higgsfield (gpt_image_2_6) em IMG (fora do git).
// Uso: IMG=<pasta das fotos> NODE_PATH=$(npm root -g) node gerar30.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const IMG = process.env.IMG;
const OUT = path.join(B, 'final-4x5'); fs.mkdirSync(OUT, { recursive: true });
const F = path.join(B, '../perpetuo-s2/fotos');
const u = p => 'file://' + p;
const FONT = u(path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2'));
const P = { a: 'vf-pv2-adulto.png', k59: 'vf-pv2-kids-5a9.png', k24: 'vf-pv2-kids-2a4.png', fam: 'vf-pv2-kit-familia.png' };
const DA = 'Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.';
const DK = 'Esses sinais podem ter várias causas. Na dúvida, fale com o pediatra.';
const DI = 'Conteúdo informativo. Higiene dos alimentos e cozimento adequado também previnem.';

// i: foto · t: tema (d escuro / l claro) · k: selo · h: título (<em> destaca) · s: apoio · p: produto · c: CTA · f: rodapé
const pecas = [
  // ---------- ADULTO / FAMÍLIA ----------
  { n: 'A01', slug: 'sushi', i: 1, t: 'd', k: '⚠ Peixe cru', h: 'Seu sushi pode vir com <em>um passageiro.</em>', s: 'Peixe cru mal conservado pode transmitir larvas como o <b>Anisakis</b>. Quem ama comida japonesa precisa cuidar de dentro também.', p: 'a', c: 'Conheça o protocolo', f: DI },
  { n: 'A02', slug: 'carne-malpassada', i: 2, t: 'd', k: '⚠ Carne malpassada', h: 'Malpassada do jeito que você gosta. <em>E do jeito que a tênia gosta.</em>', s: 'Carne crua ou malpassada é uma das formas mais comuns de pegar verme.', p: 'a', c: 'Conheça o protocolo', f: DI },
  { n: 'A03', slug: 'salada', i: 3, t: 'l', k: '⚠ Salada mal lavada', h: 'Salada é saudável. <em>Mal lavada, pode vir com ovos de verme.</em>', s: 'Ovos de lombriga são invisíveis a olho nu e grudam nas folhas.', p: 'a', c: 'Conheça o protocolo', f: DI },
  { n: 'A04', slug: 'intestino-vermes', i: 4, t: 'l', k: 'O que o espelho não mostra', h: 'O que pode estar <em>morando no seu intestino</em> agora?', s: 'Inchaço, cansaço e vontade de doce podem ser sinais. Protocolo natural de 30 dias, com 7 plantas.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A05', slug: 'doce', i: 5, t: 'd', k: 'Vontade de doce', h: 'Não é falta de força de vontade. <em>Pode ser verme.</em>', s: 'Vontade de doce fora de hora pode ser um sinal de verme.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A06', slug: 'inchaco', i: 6, t: 'd', k: 'Barriga inchada', h: 'Barriga estufada <em>todo fim de tarde?</em>', s: 'Inchaço e gases que não passam podem ser sinal de verme.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A07', slug: 'cansaco', i: 7, t: 'd', k: 'Cansaço sem motivo', h: 'Dorme 8 horas <em>e acorda cansado?</em>', s: 'Cansaço que não passa com descanso pode ser sinal de verme.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A08', slug: 'ja-tomei', i: 8, t: 'l', k: 'Já tomou vermífugo?', h: 'Tomou o comprimido <em>e os sintomas voltaram?</em>', s: 'O VermeFree é um protocolo natural de 30 dias em 2 fases: primeiro prepara o fígado, depois cuida do intestino.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A09', slug: 'exame-negativo', i: 9, t: 'd', k: 'Exame normal?', h: 'O exame deu negativo. <em>E os sintomas continuam?</em>', s: 'Muitos parasitas não soltam ovos todo dia. Uma amostra só pode não encontrar.', p: 'a', c: 'Conheça o protocolo', f: DA },
  { n: 'A10', slug: 'pet-na-cama', i: 10, t: 'l', k: 'Pet na cama', h: 'Ele dorme na sua cama e toma vermífugo. <em>E você?</em>', s: 'Quem divide a casa com pet também precisa entrar na rotina de desparasitação.', p: 'fam', c: 'Conheça os protocolos', f: DI },
  { n: 'A11', slug: 'casa-toda', i: 11, t: 'd', k: 'A casa toda', h: 'Se um da casa tem verme, <em>todos podem ter.</em>', s: 'Mesa, toalha, mãos: o verme circula pela família. Kit Família: 2 adultos + 2 crianças no mesmo ciclo.', p: 'fam', c: 'Conheça o Kit Família', f: DI },
  { n: 'A12', slug: 'frutas', i: 12, t: 'l', k: '⚠ Fruta sem lavar', h: 'Morango, uva, alface. <em>Lavou direito?</em>', s: 'Frutas e verduras mal higienizadas estão entre as formas mais comuns de pegar verme.', p: 'a', c: 'Conheça o protocolo', f: DI },
  { n: 'A13', slug: 'comida-de-rua', i: 13, t: 'd', k: '⚠ Comida de rua', h: 'Pastel, espetinho, caldo de cana. <em>Quem lavou as mãos?</em>', s: 'Comer fora é delicioso. A higiene, ninguém vê.', p: 'a', c: 'Conheça o protocolo', f: DI },
  { n: 'A14', slug: 'figado-intestino', i: 14, t: 'l', k: 'Como funciona', h: 'Primeiro o fígado. <em>Depois o intestino.</em>', s: 'Fase 1: Silimarina por 15 dias. Fase 2: tintura de 5 ervas, óleo de orégano e ornitina por mais 15. O app avisa cada dose.', p: 'a', c: 'Conheça o protocolo' },
  { n: 'A15', slug: 'adulto-tambem', i: 15, t: 'l', k: 'Não é só coisa de criança', h: 'Adulto também pega verme. <em>E quase nunca desconfia.</em>', s: 'Barriga inchada, cansaço e intestino desregulado podem ser sinais.', p: 'a', c: 'Conheça o protocolo', f: DA },
  // ---------- KIDS ----------
  { n: 'K01', slug: 'coceira-noite', i: 21, t: 'd', k: 'Sinal de alerta', h: 'Coceira no bumbum <em>à noite?</em>', s: 'Ao coçar, os ovos vão para as unhas e os lençóis, e o ciclo recomeça na casa toda.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K02', slug: 'range-dentes', i: 22, t: 'd', k: 'Sinal de alerta', h: 'Range os dentes <em>dormindo?</em>', s: 'Ranger os dentes à noite pode ser um sinal de verme em criança.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K03', slug: 'sono-agitado', i: 23, t: 'd', k: 'Sinal de alerta', h: 'Sono agitado e <em>acorda de madrugada?</em>', s: 'Sono ruim e inquieto pode ser um sinal de verme.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K04', slug: 'nao-come', i: 24, t: 'l', k: 'Sinal de alerta', h: 'Não quer comer <em>nada?</em>', s: 'Falta de apetite pode ser sinal de verme em criança.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K05', slug: 'unha-na-boca', i: 25, t: 'l', k: '⚠ Unha na boca', h: 'Unha roída é a porta de entrada <em>dos ovos de verme.</em>', s: 'Ovos microscópicos ficam embaixo das unhas e vão direto para a boca.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K06', slug: 'parquinho', i: 26, t: 'l', k: '⚠ Areia e terra', h: 'Parquinho, areia, mão na boca. <em>Já sabe o resto.</em>', s: 'Areia e terra podem ter ovos de verme.', p: 'k24', c: 'Conheça o Kids', f: DK },
  { n: 'K07', slug: 'beijo-no-pet', i: 27, t: 'l', k: 'Pet e criança', h: 'Beijo no cachorro é amor. <em>E pode ser verme.</em>', s: 'Pet e criança juntinhos: a desparasitação é para os dois.', p: 'k24', c: 'Conheça o Kids', f: DK },
  { n: 'K08', slug: 'dor-de-barriga', i: 28, t: 'l', k: 'Sinal de alerta', h: 'Barriga estufada <em>e dor de barriga?</em>', s: 'Barriga inchada e dor de barriga que vai e volta podem ser sinais de verme.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K09', slug: 'intestino-infantil', i: 29, t: 'l', k: 'Saúde infantil', h: 'Seu filho pode estar com verme <em>e você nem sabe.</em>', s: 'Coceira, sono agitado e falta de apetite: conheça os sinais.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K10', slug: 'escola', i: 30, t: 'l', k: '⚠ Na escola', h: 'Um coleguinha com verme. <em>A sala toda pode pegar.</em>', s: 'Lápis, lanche e mãos: na escola tudo é dividido.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K11', slug: 'irritado', i: 31, t: 'l', k: 'Sinal de alerta', h: 'Irritado sem motivo? <em>Pode não ser só birra.</em>', s: 'Irritação e sono ruim podem ser sinais de verme.', p: 'k24', c: 'Conheça o Kids', f: DK },
  { n: 'K12', slug: 'olheiras', i: 32, t: 'l', k: 'Sinal de alerta', h: 'Olheiras e cansaço <em>em criança?</em>', s: 'Cansaço sem explicação pode ser sinal de verme.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K13', slug: 'sabor', i: 33, t: 'l', k: 'Sabor que a criança aceita', h: 'Sem briga <em>na hora de tomar.</em>', s: 'Tinturas com enzima natural que adoça de leve, sem açúcar e sem adoçante químico. No suco, 3x ao dia.', p: 'k59', c: 'Conheça o Kids' },
  { n: 'K14', slug: 'doce-kids', i: 34, t: 'l', k: 'Sinal de alerta', h: 'Vontade de doce <em>o dia inteiro?</em>', s: 'Em criança, vontade de doce fora do normal pode ser sinal de verme.', p: 'k59', c: 'Conheça o Kids', f: DK },
  { n: 'K15', slug: 'dose-idade', i: 35, t: 'l', k: 'Dose certa para cada idade', h: 'De 2 a 4 e de 5 a 9 anos. <em>Cada um na sua dose.</em>', s: 'VermeFree Kids: 6 plantas em 2 tinturas, por 30 dias.', p: 'k24', c: 'Conheça o Kids' },
];

const html = pc => `
<img class="bg" src="${u(path.join(IMG, pc.i + '.png'))}">
<div class="ov"></div>
<img class="logo" src="${u(path.join(F, 'logo.png'))}">
<div class="c">
  <span class="kick">${pc.k}</span>
  <h1>${pc.h}</h1>
  ${pc.s ? `<p class="sub">${pc.s}</p>` : ''}
</div>
<div class="bar">
  <div class="cta">${pc.c} →</div>
  <img class="prod" src="${u(path.join(F, P[pc.p]))}">
</div>
<div class="foot"><b>vermefree.com.br</b>${pc.f ? ` · ${pc.f}` : ''}</div>`;

const css = t => {
  const d = t === 'd';
  return `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;background:#0d281d}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.ov{position:absolute;inset:0;background:${d
    ? 'linear-gradient(180deg,rgba(8,28,19,.94) 0%,rgba(8,28,19,.82) 30%,rgba(8,28,19,.25) 55%,rgba(8,28,19,0) 68%,rgba(8,28,19,.0) 78%,rgba(8,28,19,.85) 100%)'
    : 'linear-gradient(180deg,rgba(251,248,238,.96) 0%,rgba(251,248,238,.88) 30%,rgba(251,248,238,.3) 54%,rgba(251,248,238,0) 66%,rgba(8,28,19,0) 76%,rgba(8,28,19,.8) 100%)'}}
.logo{position:absolute;left:64px;top:50px;height:54px;${d ? 'filter:brightness(0) invert(1)' : ''}}
.c{position:absolute;left:64px;right:64px;top:138px}
.kick{display:inline-block;background:#d8342a;color:#fff;font-weight:900;font-size:26px;letter-spacing:2.5px;text-transform:uppercase;padding:10px 20px;border-radius:10px;box-shadow:0 8px 22px #d8342a55}
h1{margin-top:22px;font-family:Capra,Georgia,serif;font-weight:400;font-size:78px;line-height:1.03;color:${d ? '#fff' : '#12301f'};text-shadow:${d ? '0 4px 24px #0008' : 'none'}}
h1 em{font-style:normal;color:${d ? '#c6f24e' : '#d8342a'}}
.sub{margin-top:20px;max-width:900px;font-size:32px;line-height:1.3;font-weight:500;color:${d ? '#e6efe9' : '#2c3d33'}}
.sub b{font-weight:900}
.bar{position:absolute;left:64px;right:40px;bottom:78px;display:flex;align-items:flex-end;justify-content:space-between}
.cta{margin-bottom:24px;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:36px;padding:24px 46px;border-radius:70px;box-shadow:0 16px 40px #0007}
.prod{width:300px;filter:drop-shadow(0 22px 30px #000a)}
.foot{position:absolute;left:0;right:0;bottom:0;padding:16px 40px 18px;background:rgba(8,28,19,.92);color:#cfe0d4;font-size:19px;text-align:center;line-height:1.3}
.foot b{color:#c6f24e}`;
};

(async () => {
  const only = process.argv[2];
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: W, height: H } });
  for (const pc of pecas) {
    if (only && !only.split(',').includes(pc.n)) continue;
    const tmp = path.join(OUT, '_tmp.html');
    fs.writeFileSync(tmp, `<!doctype html><html><head><meta charset="utf-8"><style>${css(pc.t)}</style></head><body>${html(pc)}</body></html>`);
    await pg.goto('file://' + tmp, { waitUntil: 'load' });
    await pg.evaluate(() => document.fonts.ready);
    await pg.waitForTimeout(150);
    const f = path.join(OUT, `vf-perpetuo-dor-${pc.n.toLowerCase()}-${pc.slug}.png`);
    await pg.screenshot({ path: f });
    console.log(f);
  }
  fs.rmSync(path.join(OUT, '_tmp.html'), { force: true });
  await b.close();
})();
