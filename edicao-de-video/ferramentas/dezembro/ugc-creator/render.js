// UGC Ludi (11/12): gancho + corpo com cortes nas pausas, legenda palavra a palavra, chips de sinais, card do Kids e CTA com cupom.
// Uso: node render.js plano-A.json
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const P = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const D = path.dirname(path.resolve(process.argv[2]));
const FPS = 30, W = 1080, H = 1920, dur = P.dur, N = Math.round(dur * FPS);
const work = path.join(D, 'tmp-' + P.nome);
fs.rmSync(work, { recursive: true, force: true }); fs.mkdirSync(work, { recursive: true });
const words = P.words;
const gfim = P.segs[1].t;
const limpa = w => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[.,!?;:]/g, '');
// tempo da 1ª palavra que bate depois de t0
const at = (alvo, t0 = 0) => { const w = words.find(x => x.s >= t0 && limpa(x.w).startsWith(alvo)); if (!w) throw new Error('sem ' + alvo); return w.s; };
const fimDe = (alvo, t0 = 0) => words.find(x => x.s >= t0 && limpa(x.w).startsWith(alvo)).e;

// grupos de legenda: até 3 palavras, quebra em pontuação
const grupos = [];
let g = [];
words.forEach((w, i) => {
  g.push(i);
  const fimFrase = /[.,!?]$/.test(w.w);
  const prox = words[i + 1];
  const gap = prox ? prox.s - w.e : 1;
  if (g.length >= 3 || fimFrase || gap > 0.45 || !prox) { grupos.push(g); g = []; }
});
const G = grupos.map((ids, k) => ({ ids, ini: words[ids[0]].s, fim: Math.min(words[ids[ids.length - 1]].e + 0.35, grupos[k + 1] ? words[grupos[k + 1][0]].s : dur) }));

// cenas
const c0 = gfim;
const cenas = [];
cenas.push({ tipo: 'chips', ini: at('ranger', c0), fim: at('ou', c0) - 0.05, itens: [
  { t: at('ranger', c0), l: 'Ranger os dentes' }, { t: at('acordar', c0), l: 'Acordar à noite' },
  { t: at('bumbumzinho', c0), l: 'Coceira no bumbum' }, { t: at('irritada', c0), l: 'Irritação' }] });
cenas.push({ tipo: 'chips', ini: at('intestino', c0), fim: fimDe('apetite', c0) + 0.4, itens: [
  { t: at('intestino', c0), l: 'Intestino atrapalhado' }, { t: at('diarreia', c0), l: 'Diarreia' }, { t: at('falta', c0), l: 'Falta de apetite' }] });
cenas.push({ tipo: 'fase', ini: at('fase', c0) - 0.25, fim: at('crianca', at('fase', c0)) - 0.05, risca: at('mas', c0) });
const tB = at('brincam', c0);
cenas.push({ tipo: 'chips', ini: tB, fim: fimDe('estimacao', c0) + 0.5, itens: [
  { t: at('parquinho', c0), l: 'Parquinho' }, { t: at('escola', c0), l: 'Escola' },
  { t: at('dedinhos', c0), l: 'Dedinhos na boca' }, { t: at('bichinho', c0), l: 'Bichinho de estimação' }] });
const tV = at('vermefree', c0);
cenas.push({ tipo: 'prod', ini: tV - 0.1, fim: fimDe('idade', tV) + 0.4, liq: at('liquido', tV), idade: at('dois', tV) });
const tCta = at('toque', c0);
const tCupom = at('cupom', tCta);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:${W}px;height:${H}px;background:transparent;overflow:hidden;font-family:Inter,sans-serif}
#marca{position:absolute;left:44px;top:110px;background:#fffffff2;border-radius:40px;padding:14px 26px;box-shadow:0 8px 24px #0004}
#marca img{height:40px;display:block}
#hook{position:absolute;left:56px;right:56px;top:250px;text-align:center}
#hook p{display:inline;font-size:80px;line-height:1.14;font-weight:900;color:#fff;letter-spacing:-.03em;
  background:#173e2d;box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:8px 22px;border-radius:18px}
#hook p b{color:#c0de96}
#cap{position:absolute;left:40px;right:40px;top:1430px;text-align:center}
#cap span{display:inline-block;font-size:74px;font-weight:900;color:#fff;letter-spacing:-.02em;margin:0 10px;
  -webkit-text-stroke:3px #0d2419;text-shadow:0 7px 0 #0d2419,0 12px 26px #000b;paint-order:stroke fill;transition:none}
#cap span.on{color:#c0de96}
.cena{position:absolute;opacity:0}
.chips{left:40px;right:40px;top:250px;display:flex;flex-wrap:wrap;justify-content:center;gap:18px}
.chips span{font-size:50px;font-weight:900;color:#173e2d;background:#fff;padding:14px 30px;border-radius:60px;box-shadow:0 12px 30px #0006;white-space:nowrap}
.chips span.n{background:#c0de96}
.fase{left:0;right:0;top:250px;text-align:center}
.fase span{position:relative;display:inline-block;font-size:86px;font-weight:900;color:#fff;background:#d7262f;padding:14px 40px;border-radius:24px;box-shadow:0 16px 36px #0007}
.fase span i{position:absolute;left:24px;right:24px;top:50%;height:12px;margin-top:-6px;background:#fff;border-radius:8px;transform-origin:left center;transform:scaleX(0)}
.prod{left:50%;top:170px;width:880px;margin-left:-440px;text-align:center}
.prod .f{position:relative;height:560px;background:radial-gradient(ellipse at 50% 62%,#f6faf1,#c7dfba);border-radius:46px;border:8px solid #fff;box-shadow:0 30px 60px #0009;overflow:hidden}
.prod .f img{position:absolute;bottom:-10px;height:600px;width:600px;object-fit:contain}
.prod .f img.a{left:-60px}.prod .f img.b{right:-60px}
.prod .tags{display:flex;justify-content:center;gap:14px;margin-top:-34px;position:relative}
.prod .tags span{font-size:38px;font-weight:900;padding:12px 26px;border-radius:40px;background:#173e2d;color:#c0de96;opacity:0}
#cta{position:absolute;left:70px;right:70px;top:300px;background:#fff;border-radius:38px;padding:34px 34px 32px;text-align:center;box-shadow:0 24px 60px #0008;opacity:0}
#cta img{height:56px}
#cta p{font-size:46px;font-weight:900;color:#173e2d;margin:16px 0 18px;letter-spacing:-.02em;line-height:1.1}
#cta .cup{display:inline-block;font-size:30px;font-weight:800;color:#173e2d;letter-spacing:.04em;text-transform:uppercase;margin-bottom:10px}
#cta .code{display:block;font-size:96px;font-weight:900;letter-spacing:.06em;color:#173e2d;border:5px dashed #5ebc43;border-radius:24px;padding:6px 0 10px;margin:0 30px 22px;background:#f1f8ea}
#cta .btn{background:#5ebc43;color:#fff;font-size:44px;font-weight:900;border-radius:80px;padding:24px 0}
</style></head><body>
<div id="marca"><img src="file://${D}/img/logo.png"></div>
${cenas.map((c, k) => c.tipo === 'chips' ? `<div class="cena chips" data-k="${k}">${c.itens.map((it, j) => `<span data-j="${j}">${it.l}</span>`).join('')}</div>`
  : c.tipo === 'fase' ? `<div class="cena fase" data-k="${k}"><span>"É só fase"<i></i></span></div>`
  : `<div class="cena prod" data-k="${k}"><div class="f"><img class="a" src="file://${D}/img/kids24.png"><img class="b" src="file://${D}/img/kids59.png"></div><div class="tags"><span data-q="0">Líquido, à base de plantas</span><span data-q="1">2 a 9 anos</span></div></div>`).join('')}
<div id="hook"><p>${P.hook}</p></div><div id="cap"></div>
<div id="cta"><img src="file://${D}/img/logo.png"><p>Reconheceu algum sinal? Conheça o VermeFree Kids</p><span class="cup">Use meu cupom</span><span class="code">LUDI</span><div class="btn">Toque no botão abaixo</div></div>
<script>
const W=${JSON.stringify(words)}, G=${JSON.stringify(G)}, C=${JSON.stringify(cenas)}, GF=${gfim}, TC=${tCta}, TCU=${tCupom}, DUR=${dur};
const mola=x=>x<=0?0:x>=1?1:1-Math.exp(-7*x)*Math.cos(9*x);
const ease=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
let atual=-1;
window.render=t=>{
  const hook=document.querySelector('#hook'), hi=t/0.35, ho=(GF-t)/0.2;
  hook.style.opacity=t>GF?0:Math.min(1,Math.min(mola(hi),ease(ho))*1.3); hook.style.transform='scale('+(0.85+0.15*mola(hi))+')';
  const cap=document.querySelector('#cap'), i=G.findIndex(g=>t>=g.ini&&t<g.fim);
  if(i!==atual){atual=i;cap.innerHTML=i<0?'':G[i].ids.map(j=>'<span data-w="'+j+'">'+W[j].w+'</span>').join(' ');}
  cap.style.opacity=(i<0||t>=TC)?0:1;
  if(i>=0){const k=mola((t-G[i].ini)/0.2); cap.style.transform='translateY('+(26*(1-k))+'px) scale('+(0.92+0.08*k)+')';
    cap.querySelectorAll('span').forEach(s=>{const w=W[+s.dataset.w]; const on=t>=w.s; s.classList.toggle('on',on&&t<w.e+0.15); s.style.opacity=on?1:0.55;});}
  let topo=false;
  C.forEach((c,k)=>{const el=document.querySelector('.cena[data-k="'+k+'"]'); const on=t>=c.ini&&t<=c.fim; if(on) topo=true;
    el.style.opacity=on?Math.min(ease((t-c.ini)/0.25),ease((c.fim-t)/0.25)):0;
    if(c.tipo==='chips') c.itens.forEach((it,j)=>{const e=el.querySelector('[data-j="'+j+'"]'); const m=mola((t-it.t)/0.35);
      e.style.opacity=t<it.t?0:1; e.style.transform='scale('+(0.5+0.5*m)+') translateY('+(40*(1-m))+'px)';
      const ult=c.itens.filter(x=>t>=x.t).length-1; e.classList.toggle('n',j===ult);});
    if(c.tipo==='fase'){const s=el.querySelector('span'); const m=mola((t-c.ini)/0.35); s.style.transform='scale('+(0.6+0.4*m)+') rotate('+(-3*m)+'deg)';
      el.querySelector('i').style.transform='scaleX('+ease((t-c.risca)/0.3)+')';}
    if(c.tipo==='prod'){const m=mola((t-c.ini)/0.4); el.style.transform='scale('+(0.75+0.25*m)+') translateY('+(80*(1-m))+'px)';
      [c.liq,c.idade].forEach((tt,q)=>{const s=el.querySelector('[data-q="'+q+'"]'); const mm=mola((t-tt)/0.35); s.style.opacity=t<tt?0:1; s.style.transform='scale('+(0.5+0.5*mm)+')';});}
  });
  document.querySelector('#marca').style.opacity=(t>=TC||t<GF||topo)?0:1;
  const cta=document.querySelector('#cta'), ci=(t-TC)/0.45; cta.style.opacity=t<TC?0:Math.min(1,ci*2.2);
  cta.style.transform='translateY('+(160*(1-mola(ci)))+'px)';
  const code=cta.querySelector('.code'), cu=mola((t-TCU)/0.4); code.style.transform='scale('+(t<TCU?1:1+0.12*Math.sin(Math.min(1,(t-TCU)/0.5)*Math.PI))+')';
};
</script></body></html>`;
const hf = path.join(work, 'overlay.html'); fs.writeFileSync(hf, html);

(async () => {
  // 1) base: cortes + zoom alternado + espelho nos ganchos
  const parts = [], a = [];
  P.segs.forEach((s, k) => {
    const inp = s.src === 'g' ? 0 : 1;
    const flip = 'hflip,';
    const z = k === 0 ? 1.0 : (k % 2 === 0 ? 1.09 : 1.0);
    const crop = z > 1 ? `,crop=iw/${z}:ih/${z}:(iw-ow)/2:(ih-oh)*0.35,scale=${W}:${H}:flags=lanczos` : '';
    parts.push(`[${inp}:v]trim=${s.a}:${s.b},setpts=PTS-STARTPTS,fps=${FPS},scale=${W}:${H}:flags=lanczos,${flip}setsar=1${crop}[v${k}]`);
    const d = s.b - s.a;
    parts.push(`[${inp}:a]atrim=${s.a}:${s.b},asetpts=PTS-STARTPTS,aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d=0.015,afade=t=out:st=${(d - 0.02).toFixed(3)}:d=0.02[a${k}]`);
    a.push(`[v${k}][a${k}]`);
  });
  const fc = parts.join(';') + ';' + a.join('') + `concat=n=${P.segs.length}:v=1:a=1[v][a]`;
  const base = path.join(work, 'base.mp4');
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', `brutos/${P.gancho}.mp4`, '-i', 'brutos/corpo.mp4', '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-crf', '16', '-preset', 'fast', '-c:a', 'aac', '-b:a', '256k', base], { cwd: D, stdio: 'inherit' });
  // 2) overlay quadro a quadro
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + hf); await p.evaluate(() => document.fonts.ready);
  for (let f = 0; f < N; f++) {
    await p.evaluate(t => window.render(t), f / FPS);
    await p.screenshot({ path: path.join(work, String(f).padStart(5, '0') + '.png'), omitBackground: true });
  }
  await b.close();
  // 3) composição final
  const out = path.join(D, 'final', `VF-UGC-Ludi-Kids-gancho${P.nome}.mp4`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', base, '-framerate', String(FPS), '-i', path.join(work, '%05d.png'),
    '-filter_complex', '[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]', '-map', '[v]', '-map', '0:a', '-t', String(dur),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-af', 'loudnorm=I=-14:TP=-1:LRA=11', '-movflags', '+faststart', out], { stdio: 'inherit' });
  console.log('ok', out);
})();
