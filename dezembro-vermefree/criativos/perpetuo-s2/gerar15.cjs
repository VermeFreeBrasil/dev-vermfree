// Perpétuo VermeFree · semana 2 · 15 estáticos 4:5 (1080x1350). Copy de dor e benefício (Pedro, 02/12),
// sem oferta de campanha, preço só 3x igual ao site, frases do site/semana 1/avaliações reais. Sem promessa de cura.
// Uso: NODE_PATH=$(npm root -g) node gerar15.cjs
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const B = __dirname, W = 1080, H = 1350;
const OUT = path.join(B, 'final-4x5'); fs.mkdirSync(OUT, { recursive: true });
const u = p => 'file://' + path.join(B, p);
const FONT = 'file://' + path.join(B, '../perpetuo-s1/fontes/caprasimo.woff2');
const P = { a: 'vf-pv2-adulto.png', k59: 'vf-pv2-kids-5a9.png', k24: 'vf-pv2-kids-2a4.png', fam: 'vf-pv2-kit-familia.png' };
const PR = { a: '3x R$ 115,67 sem juros', k59: '3x R$ 129,67 sem juros', k24: '3x R$ 90,00 sem juros' };
const DISC = 'Esses sinais podem ter várias causas. Na dúvida, procure um profissional de saúde.';

// t: tema (l = claro, d = escuro) · k: kicker · h: título · s: subtítulo · p: produto · pr: preço · c: CTA · f: rodapé extra · x: bloco extra
const pecas = [
  { n: '01', slug: 'inchaco', t: 'l', k: 'Sinal que muita gente ignora', h: 'Inchaço<br><em>que não passa?</em>', s: 'Barriga inchada e gases podem ser sinais de verme. Protocolo natural de 30 dias, com 7 plantas.', p: 'a', pr: 'a', c: 'Conheça o protocolo', f: DISC },
  { n: '02', slug: 'cansaco', t: 'd', k: 'Você dorme e acorda cansado?', h: 'Cansaço sem explicação<br><em>no meio da tarde?</em>', s: 'Pode ser sinal de verme. Cuide de dentro com um protocolo natural de 30 dias.', p: 'a', pr: 'a', c: 'Conheça o protocolo', f: DISC },
  { n: '03', slug: 'doce', t: 'l', k: 'Não é só falta de força de vontade', h: 'Vontade de doce<br><em>fora de hora?</em>', s: 'Vontade de doce fora do normal pode ser sinal de verme. 7 plantas, 30 dias, o app avisa cada dose.', p: 'a', pr: 'a', c: 'Conheça o protocolo', f: DISC },
  { n: '04', slug: 'intestino', t: 'd', k: 'Toque nos sinais', h: 'Intestino desregulado<br><em>de novo?</em>', s: 'Um dos sinais mais comuns de verme. Protocolo natural com tintura de 5 ervas, óleo de orégano, ornitina e silimarina.', p: 'a', pr: 'a', c: 'Conheça o protocolo', f: DISC },
  { n: '05', slug: '30-dias-app', t: 'l', k: 'Simples de seguir', h: '30 dias, 2 fases de 15.<br><em>O app avisa cada dose.</em>', x: 'fases', p: 'a', pr: 'a', c: 'Conheça o protocolo' },
  { n: '06', slug: 'figado', t: 'd', k: 'O que tem dentro', h: 'Com apoio ao fígado:<br><em>Silimarina no protocolo.</em>', s: 'Tintura de 5 ervas, Óleo de Orégano, Ornitina e Silimarina. Tudo natural, nada escondido.', p: 'a', pr: 'a', c: 'Veja o que tem dentro' },
  { n: '07', slug: 'avaliacao-doce', t: 'l', k: '★★★★★ Compra verificada', x: 'quote', q: '“Gostei bastante. A minha vontade de comer doce desapareceu!”', qn: 'Talita, cliente VermeFree', h: '', p: 'a', pr: 'a', c: 'Ver todas as avaliações', f: 'Avaliação real publicada no site (Judge.me). Resultados podem variar de pessoa para pessoa.' },
  { n: '08', slug: 'avaliacao-intestino', t: 'd', k: '★★★★★ Compra verificada', x: 'quote', q: '“Segundo protocolo que realizo. Intestino parou de ficar estufado, só benefícios.”', qn: 'Luciana, cliente VermeFree', h: '', p: 'a', pr: 'a', c: 'Ver todas as avaliações', f: 'Avaliação real publicada no site (Judge.me). Resultados podem variar de pessoa para pessoa.' },
  { n: '09', slug: 'kids-apetite', t: 'l', k: 'VermeFree Kids', h: 'Falta de apetite?<br><em>Pode ser sinal de verme.</em>', s: 'Em criança, falta de apetite e barriga inchada podem ser sinais. Plantas em dose de criança, por 30 dias.', p: 'k59', pr: 'k59', c: 'Conheça o Kids', f: DISC },
  { n: '10', slug: 'kids-sem-acucar', t: 'd', k: 'VermeFree Kids', h: 'Sem açúcar e sem adoçante químico.<br><em>Sabor que a criança aceita.</em>', s: 'Simples de dar: no suco, 3x ao dia.', p: 'k59', pr: 'k59', c: 'Conheça o Kids' },
  { n: '11', slug: 'kids-2-anos', t: 'l', k: 'VermeFree Kids 2 a 4 anos', h: 'A partir de 2 anos,<br><em>na dose da idade.</em>', s: 'Duas tinturas com a dose da idade, diluídas em água ou suco.', p: 'k24', pr: 'k24', c: 'Conheça o Kids 2 a 4' },
  { n: '12', slug: 'familia', t: 'd', k: 'Kit Família', h: '2 adultos + 2 crianças<br><em>no mesmo ciclo.</em>', s: 'Um protocolo natural para cada idade da casa, num pedido só.', p: 'fam', c: 'Conheça o Kit Família' },
  { n: '13', slug: 'farmacia', t: 'l', k: 'Quem faz', h: 'Feito em farmácia<br><em>de manipulação.</em>', s: 'Sintonia Pharma Farmácia com Manipulação · CNPJ 37.560.104/0001-60. Protocolos naturais com dose certa para cada idade.', p: 'a', pr: 'a', c: 'Conheça a VermeFree' },
  { n: '14', slug: 'compra-segura', t: 'd', k: 'Pode comprar tranquilo', h: 'Compra segura,<br><em>direto do site oficial.</em>', x: 'selos', p: 'a', pr: 'a', c: 'Comprar no site oficial' },
  { n: '15', slug: 'pet', t: 'l', k: 'Quem tem pet em casa', h: 'O pet toma vermífugo.<br><em>E a família?</em>', s: 'Quem tem pet em casa também entra na rotina de desparasitação, de 1 a 4 vezes por ano.', p: 'fam', c: 'Conheça os protocolos' },
];

const extra = pc => {
  if (pc.x === 'fases') return `<div class="fases"><div><b>Fase 1</b><span>15 dias</span></div><i>→</i><div><b>Fase 2</b><span>15 dias</span></div></div><p class="sub">📱 O app avisa a hora de cada dose. Você só segue.</p>`;
  if (pc.x === 'selos') return `<div class="selos"><span>🔒 Compra segura</span><span>📦 Entrega para todo o Brasil</span><span>💳 3x sem juros</span><span>💬 Atendimento no WhatsApp</span></div><p class="sub">Compre só em <b>vermefree.com.br</b>.</p>`;
  if (pc.x === 'quote') return `<div class="quote"><p>${pc.q}</p><small>— ${pc.qn}</small></div><p class="nota"><b>4,9</b> ★★★★★ · avaliações reais no site</p>`;
  return '';
};

const html = pc => `
<div class="top"><img class="logo" src="${u('fotos/logo.png')}"></div>
<div class="c" style="top:${pc.x === 'quote' ? 150 : 140}px">
  <p class="kick">${pc.k}</p>
  ${pc.h ? `<h1>${pc.h}</h1>` : ''}
  ${pc.s ? `<p class="sub">${pc.s}</p>` : ''}
  ${extra(pc)}
</div>
<img class="prod" src="${u('fotos/' + P[pc.p])}">
<div class="bot">
  ${pc.pr ? `<p class="price">${PR[pc.pr]}</p>` : ''}
  <div class="cta">${pc.c} →</div>
</div>
<div class="foot"><span>vermefree.com.br</span>${pc.f ? `<small>${pc.f}</small>` : ''}</div>`;

const css = t => `
@font-face{font-family:Capra;src:url(${FONT})}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden}
body{position:relative;font-family:Inter,sans-serif;${t === 'l' ? 'background:radial-gradient(ellipse 80% 60% at 50% 30%,#fffdf6 0,#f3efe2 70%);color:#153c2c' : 'background:radial-gradient(ellipse 80% 60% at 50% 35%,#1e5039 0,#153c2c 55%,#0d281d 100%);color:#f6f5ec'}}
.top{position:absolute;left:0;right:0;top:46px;display:flex;justify-content:center}
.logo{height:60px;${t === 'l' ? '' : 'background:#fff;border-radius:14px;padding:8px 14px'}}
.c{position:absolute;left:70px;right:70px;text-align:center}
.kick{font-weight:800;font-size:28px;letter-spacing:3px;text-transform:uppercase;color:${t === 'l' ? '#3e8e2e' : '#c0de96'};margin-bottom:18px}
h1{font-family:Capra,Georgia,serif;font-weight:400;font-size:84px;line-height:1.04}
h1 em{font-style:normal;color:${t === 'l' ? '#5ebc43' : '#c0de96'}}
.sub{margin:22px auto 0;max-width:900px;font-size:34px;line-height:1.32;color:${t === 'l' ? '#33463b' : '#d6dfd9'}}
.sub b{font-weight:800}
.prod{position:absolute;left:50%;transform:translateX(-50%);bottom:330px;width:440px;filter:drop-shadow(0 26px 36px ${t === 'l' ? '#153c2c40' : '#0009'})}
.bot{position:absolute;left:0;right:0;bottom:110px;text-align:center}
.price{font-weight:900;font-size:44px;margin-bottom:20px;color:${t === 'l' ? '#153c2c' : '#fff'}}
.cta{display:inline-block;background:linear-gradient(180deg,#78d35b,#3c9a2a);color:#fff;font-weight:900;font-size:36px;padding:22px 52px;border-radius:70px;box-shadow:0 16px 40px #3c9a2a55}
.foot{position:absolute;left:40px;right:40px;bottom:26px;text-align:center}
.foot span{display:block;font-size:24px;font-weight:800;color:${t === 'l' ? '#3e8e2e' : '#c0de96'};margin-bottom:4px}
.foot small{display:block;font-size:18px;line-height:1.3;color:${t === 'l' ? '#6b7b72' : '#9fb6a8'}}
.fases{display:flex;justify-content:center;align-items:center;gap:22px;margin-top:30px}
.fases div{background:${t === 'l' ? '#fff' : '#ffffff12'};border:2px solid #5ebc43;border-radius:24px;padding:20px 34px}
.fases b{display:block;font-size:34px}.fases span{font-size:28px;color:#5ebc43;font-weight:800}
.fases i{font-style:normal;font-size:46px;color:#5ebc43}
.selos{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:30px}
.selos span{font-size:28px;font-weight:800;padding:18px;border-radius:20px;background:#ffffff12;border:1.5px solid #c0de9666}
.quote{margin-top:10px;background:${t === 'l' ? '#fff' : '#ffffff10'};border-radius:30px;padding:40px 46px;box-shadow:0 20px 50px ${t === 'l' ? '#153c2c1f' : '#0006'};text-align:left}
.quote p{font-family:Capra,Georgia,serif;font-size:58px;line-height:1.12}
.quote small{display:block;margin-top:20px;font-size:28px;font-weight:700;color:${t === 'l' ? '#3e8e2e' : '#c0de96'}}
.nota{margin-top:24px;font-size:30px;color:${t === 'l' ? '#33463b' : '#d6dfd9'}}.nota b{font-size:40px;color:#f5b301}
`;

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: W, height: H } })).newPage();
  for (const pc of pecas) {
    const f = path.join(OUT, 'tmp.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css(pc.t)}${pc.x === 'quote' ? '.prod{width:330px;bottom:340px}' : ''}${pc.p === 'fam' ? '.prod{width:500px}' : ''}</style></head><body>${html(pc)}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(OUT, `vf-perpetuo-s2-${pc.n}-${pc.slug}.png`) });
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
  console.log('ok', pecas.length);
})();
