// Perpétuo VermeFree · semana 4 · 15 estáticos 4:5 (1080x1350). Copy de dor e benefício (Pedro, 02/12),
// Semana 4 (21/12): ângulos novos (mito, avós, vermífugo comum, fígado, plantas, app, escola, vegetal, garantia, 3 avaliações, lua nova, FAQ). Copy do site/FAQ/falas aprovadas do Dr. William.
// sem oferta de campanha, SEM PREÇO (Pedro, 02/12: "não gosto de preço nos anúncios"), frases do site/semana 1/avaliações reais. Sem promessa de cura.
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
  { n: '01', slug: 'mito-adulto', t: 'l', k: 'Mito', h: 'Desparasitação<br><em>não é só coisa de criança.</em>', s: 'Adulto também cuida. Protocolo VermeFree Adulto, a partir de 10 anos: 30 dias, em 2 fases.', p: 'a', c: 'Conheça o protocolo' },
  { n: '02', slug: 'avos-6-meses', t: 'd', k: 'Um hábito que se perdeu', h: 'Seus avós desparasitavam<br><em>de 6 em 6 meses. E você?</em>', s: 'Quem cuida da rotina repete o protocolo de 1 a 4 vezes por ano.', p: 'a', c: 'Conheça o protocolo' },
  { n: '03', slug: 'vermifugo-comum', t: 'l', k: 'Qual a diferença?', h: 'Vermífugo comum<br><em>age em poucos tipos.</em>', s: 'O protocolo VermeFree combina plantas em 2 fases e combate mais de 100 tipos de parasitas.', p: 'a', c: 'Entenda o protocolo' },
  { n: '04', slug: 'figado-primeiro', t: 'd', k: 'A ordem faz diferença', h: 'Primeiro prepara o fígado.<br><em>Depois limpa o intestino.</em>', x: 'fases2', p: 'a', c: 'Entenda as 2 fases' },
  { n: '05', slug: 'plantas', t: 'l', k: 'O que tem dentro', h: '7 plantas.<br><em>Nada escondido.</em>', s: 'Tintura de 5 ervas, Óleo de Orégano, Ornitina e Silimarina. Sem metais pesados.', p: 'a', c: 'Veja o que tem dentro' },
  { n: '06', slug: 'app-avisa', t: 'd', k: 'Você não precisa lembrar', h: 'O app avisa<br><em>cada dose, na hora certa.</em>', s: 'Acompanhe o pedido, receba o calendário dos 30 dias e siga o passo a passo, com lembrete na hora.', p: 'a', c: 'Conheça o protocolo' },
  { n: '07', slug: 'kids-escola', t: 'l', k: 'VermeFree Kids 5 a 9 anos', h: 'Cuidado de rotina<br><em>para a idade escolar.</em>', s: 'O cuidado que muitas famílias escolhem para a criança em idade escolar, com calendário no app.', p: 'k59', c: 'Conheça o Kids', f: 'Não é medicamento e não substitui o pediatra.' },
  { n: '08', slug: 'vegetal', t: 'd', k: 'Fórmula natural', h: '100% vegetal.<br><em>Sem metais pesados.</em>', s: 'Plantas em 2 fases de 15 dias, feitas em farmácia de manipulação.', p: 'a', c: 'Conheça a fórmula' },
  { n: '09', slug: 'garantia-7-dias', t: 'l', k: 'Compra sem risco', h: '7 dias<br><em>para desistir.</em>', s: 'Você tem 7 dias depois de receber para desistir, com o produto lacrado.', p: 'a', c: 'Comprar no site oficial' },
  { n: '10', slug: 'avaliacao-disposta', t: 'd', k: '★★★★★ Compra verificada', x: 'quote', q: '“Me senti muito melhor, mais disposta e sem fome louca sem motivo.”', qn: 'cliente VermeFree', h: '', p: 'a', c: 'Ver todas as avaliações', f: 'Avaliação real publicada no site (Judge.me). Resultados podem variar de pessoa para pessoa.' },
  { n: '11', slug: 'avaliacao-inchada', t: 'l', k: '★★★★★ Compra verificada', x: 'quote', q: '“Me senti melhor, menos inchada, sono melhor e com menos vontade de comer doces.”', qn: 'cliente VermeFree', h: '', p: 'a', c: 'Ver todas as avaliações', f: 'Avaliação real publicada no site (Judge.me). Resultados podem variar de pessoa para pessoa.' },
  { n: '12', slug: 'avaliacao-natural', t: 'd', k: '★★★★★ Compra verificada', x: 'quote', q: '“Natural que funciona, amei.”', qn: 'cliente VermeFree', h: '', p: 'a', c: 'Ver todas as avaliações', f: 'Avaliação real publicada no site (Judge.me). Resultados podem variar de pessoa para pessoa.' },
  { n: '13', slug: 'lua-nova', t: 'l', k: 'No ritmo da lua nova', h: 'Os 30 dias já começam<br><em>na lua nova certa.</em>', s: 'O app manda o seu calendário: 15 dias de preparação e, na lua nova, começa a fase 2.', p: 'a', c: 'Conheça o protocolo' },
  { n: '14', slug: 'efeito-colateral', t: 'd', k: 'Pergunta frequente', h: 'Tem efeito<br><em>colateral?</em>', s: 'A fórmula é fitoterápica. A maioria segue a rotina normalmente. Algumas pessoas sentem reações leves e passageiras, como enjoo ou intestino solto.', p: 'a', c: 'Tire suas dúvidas', f: 'Se incomodar, fale com a gente ou com seu médico.' },
  { n: '15', slug: 'quem-nao-pode', t: 'l', k: 'Antes de começar', h: 'Quem não pode<br><em>tomar?</em>', s: 'Gestantes, lactantes e pessoas com sensibilidade ao álcool (a tintura é alcoólica). Usa remédio contínuo? Converse com seu médico antes.', p: 'a', c: 'Tire suas dúvidas' },
];

const extra = pc => {
  if (pc.x === 'fases2') return `<div class="fases"><div><b>Fase 1</b><span>Silimarina · 15 dias</span></div><i>→</i><div><b>Fase 2</b><span>Tintura + Orégano + Ornitina · 15 dias</span></div></div>`;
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
.prod{position:absolute;left:50%;transform:translateX(-50%);bottom:250px;width:470px;filter:drop-shadow(0 26px 36px ${t === 'l' ? '#153c2c40' : '#0009'})}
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
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css(pc.t)}${pc.x === 'quote' ? '.prod{width:360px;bottom:260px}' : ''}${pc.p === 'fam' ? '.prod{width:500px}' : ''}${pc.x === 'fases2' ? '.prod{width:400px;bottom:240px}.fases span{font-size:24px}' : ''}</style></head><body>${html(pc)}</body></html>`);
    await p.goto('file://' + f); await p.waitForTimeout(400);
    await p.screenshot({ path: path.join(OUT, `vf-perpetuo-s4-${pc.n}-${pc.slug}.png`) });
  }
  fs.unlinkSync(path.join(OUT, 'tmp.html'));
  await b.close();
  console.log('ok', pecas.length);
})();
