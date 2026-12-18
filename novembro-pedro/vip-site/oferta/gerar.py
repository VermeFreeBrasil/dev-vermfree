#!/usr/bin/env python3
# Gera novembro-pedro/vip-site/oferta/index.html (página da oferta da aula ao vivo, vip.vermefree.com.br/oferta)
import sys
OUT = sys.argv[1]
P = [
 ("Protocolo Adulto", "A partir de 10 anos · 30 dias, em 2 fases", 34700, "48772143415515",
  "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/vf-adulto-v4-02-o-que-vem.jpg?v=1792956252&width=600", False),
 ("VermeFree Kids 2 a 4 anos", "Crianças de 2 a 4 anos · dose pela idade, 30 dias", 27000, "48772145250523",
  "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/vf-kids-v4-01-sono.jpg?v=1792960020&width=600", False),
 ("VermeFree Kids 5 a 9 anos", "Crianças de 5 a 9 anos · dose pela idade, 30 dias", 38900, "48772147085531",
  "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/vf-kids-v4-01-sono.jpg?v=1792960020&width=600", False),
 ("Kit Família", "2 adultos + 2 crianças, no mesmo ciclo", 115000, "48772149739739",
  "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/produto-card-4-kit-familia-crop.png?v=1778699873&width=600", True),
]
def brl(c):
    s = f"{c/100:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return "R$ " + s
ADULTO_CENTS, ADULTO_VID = 34700, "48772143415515"
ADULTO_IMG = "https://cdn.shopify.com/s/files/1/0827/3267/9387/files/vf-adulto-v4-02-o-que-vem.jpg?v=1792956252&width=900"
opts = ""
for q, nome, sub, tag in [(1, "1 kit", "1 pessoa · 30 dias", ""), (2, "2 kits", "2 pessoas da casa", ""), (3, "3 kits", "3 pessoas da casa", "")]:
    full = ADULTO_CENTS * q
    por = full * 90 // 100
    parc = (por + 1) // 3
    opts += f'''          <label class="opt"><input type="radio" name="kits" value="{q}"{' checked' if q == 1 else ''} data-full="{brl(full)}" data-por="{brl(por)}" data-parc="{brl(parc)}" data-eco="{brl(full - por)}" data-frete="{1 if por >= 29900 else 0}"><span class="ob"><b>{nome}</b><small>{sub}</small><em>3x {brl(parc)}</em></span></label>
'''
p1 = ADULTO_CENTS * 90 // 100
cards = f'''      <div class="prod">
        <div class="pimg"><span class="tag">10% OFF</span><img src="{ADULTO_IMG}" alt="Protocolo VermeFree Adulto: Tintura, Óleo de Orégano, Ornitina e Silimarina" width="450" height="450"></div>
        <div class="pinfo">
          <h3>Protocolo VermeFree Adulto</h3>
          <p class="who">Tintura, Óleo de Orégano, Ornitina e Silimarina · a partir de 10 anos · 30 dias, em 2 fases · 1 kit por pessoa</p>
          <p class="lbl">Quantos kits você quer levar?</p>
          <div class="opts">
{opts}          </div>
          <div class="sum">
            <div class="cup"><span class="code">CUPOM LIVEDRW</span><span>10% OFF já aplicado</span></div>
            <s data-xfull>de {brl(ADULTO_CENTS)}</s>
            <div class="parcbig"><small>3x de</small> <span data-xparc>{brl((p1 + 1) // 3)}</span> <small>sem juros</small></div>
            <div class="avista">ou <b data-xpor>{brl(p1)}</b> à vista no Pix</div>
            <div class="eco">Você economiza <b data-xeco>{brl(ADULTO_CENTS - p1)}</b></div>
            <div class="frete" data-xfrete hidden>🚚 Frete grátis neste pedido</div>
          </div>
          <a class="btn buy" data-buy href="https://vermefree.com.br/cart/{ADULTO_VID}:1?discount=LIVEDRW&attributes%5Borigem%5D=live2-drwilliam">QUERO MEU PROTOCOLO</a>
          <p class="urg">⏰ Termina sábado, 19/12 às 23h59 · faltam <span data-cdtxt></span></p>
          <p class="mini">🧄 Óleo de alho de brinde só para os 20 primeiros pedidos · 📘 Manual em PDF em todo pedido</p>
        </div>
      </div>
'''

HTML = r'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<title>Oferta exclusiva da aula · VermeFree</title>
<meta name="description" content="Oferta exclusiva para quem assistiu à aula ao vivo sobre saúde intestinal.">
<!--
  07/12 (Pedro, tarefa c9c3f): página da oferta exclusiva da aula ao vivo (Webinário Dr. William), em vip.vermefree.com.br/oferta.
  Mesmo visual da página de captura aula.vermefree.com.br (Gabriel): #0b3b2c, #c6f24e, Inter Tight 800 + Inter, retrato redondo com anel lima.
  Oferta: cupom LIVEDRW, 10% em tudo, de qui 17/12 21h a sáb 19/12 23h59 (2ª live; 1ª live foi 10 a 11/12) (America/Sao_Paulo).
  Antes das 21h de 17/12 a página mostra só "a oferta abre durante a aula" (a ficha proíbe preço antes do pitch).
  Prévia antes da hora: ?previa=1 . Depois de 19/12 23h59: "a oferta da aula terminou".
  Botão: https://vermefree.com.br/cart/48772143415515:QTD?discount=LIVEDRW&attributes%5Borigem%5D=live2-drwilliam (checkout com o cupom aplicado).
  07/12 (Pedro): só o Protocolo Adulto, com seletor de 1, 2 ou 3 kits. Preço fixo aqui (Adulto 347); se mudar na loja, gerar de novo.
-->
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','2239781696850189');fbq('track','PageView');
</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
:root{--deep:#0b3b2c;--lime:#c6f24e;--green:#2c8a5c;--paper:#f6f8f2;--card:#fff;--ink:#14201a;--mute:#4b5a51;--line:#dde4dc;--soft:#eaf3e3}
*{box-sizing:border-box;min-width:0}
[hidden]{display:none!important}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.6 Inter,system-ui,sans-serif;overflow-x:clip;-webkit-text-size-adjust:100%}
h1,h2,h3{font-family:"Inter Tight",Inter,sans-serif;letter-spacing:-.02em;line-height:1.05;margin:0}
a{color:var(--green)}
.band{padding-block:clamp(36px,6vw,84px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1160px;margin:0 auto}
.btn{display:inline-block;border:0;border-radius:12px;padding:16px 28px;background:var(--lime);color:#0b2a1f;font:800 17px/1.2 "Inter Tight",sans-serif;letter-spacing:.01em;cursor:pointer;text-align:center;text-decoration:none;min-height:52px}
.btn:hover{filter:brightness(1.05)}
.btn:focus-visible{outline:3px solid var(--green);outline-offset:2px}
.btn.dark{background:var(--deep);color:#f2f7ee}
.hero{background:var(--deep);color:#f2f7ee;padding-top:calc(env(safe-area-inset-top,0px) + clamp(32px,5vw,80px))}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(28px,5vw,72px);align-items:center}
.date{display:inline-flex;flex-wrap:wrap;gap:6px;align-items:center;background:rgba(198,242,78,.14);color:var(--lime);border:1px solid rgba(198,242,78,.35);padding:6px 14px;border-radius:999px;font-weight:600;font-size:14px}
.date b{white-space:nowrap}
.hero h1{font-size:clamp(30px,4.3vw,54px);font-weight:800;margin:20px 0 16px}
.hero h1 em{font-style:normal;color:var(--lime)}
.sub{font-size:clamp(16px,1.5vw,19px);color:#cfe0d4;max-width:32em;margin:0}
.cd{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.cd div{background:rgba(255,255,255,.07);border:1px solid rgba(198,242,78,.25);border-radius:12px;padding:8px 12px;text-align:center;min-width:64px}
.cd b{display:block;font:800 26px/1.1 "Inter Tight",sans-serif;color:var(--lime)}
.cd span{font-size:12px;color:#a9c4b2;text-transform:uppercase;letter-spacing:.06em}
.hero .btn{margin-top:24px}
.note{margin-top:10px;font-size:13px;color:#a9c4b2}
.portrait{display:grid;justify-items:center;gap:18px;text-align:center}
.ring{position:relative;width:min(100%,360px);aspect-ratio:1}
.ring svg{position:absolute;inset:-6%;width:112%;height:112%}
.ring img{position:absolute;inset:6%;width:88%;height:88%;border-radius:50%;object-fit:cover;border:5px solid var(--lime)}
.portrait p{margin:0;font-size:15px;color:#dbe8dd;max-width:20em;line-height:1.4}
.portrait b{display:block;color:var(--lime);font-size:13px;font-weight:600;margin-bottom:3px}
.sec-h{text-align:center;max-width:720px;margin:0 auto 34px}
.sec-h h2{font-size:clamp(28px,3.6vw,44px)}
.sec-h p{margin:10px 0 0;color:var(--mute)}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.card{position:relative;display:flex;flex-direction:column;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:18px;text-align:center}
.card.top{border-color:var(--green);box-shadow:0 10px 30px rgba(11,59,44,.12)}
.tag{position:absolute;top:12px;left:12px;z-index:1;background:var(--lime);color:#0b2a1f;font:800 13px/1 "Inter Tight",sans-serif;padding:6px 10px;border-radius:999px}
.tag.alt{left:auto;right:12px;background:var(--deep);color:var(--lime)}
.card img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:12px;background:var(--soft);margin-bottom:12px}
.card h3{font-size:20px;letter-spacing:-.01em}
.card .who{font-size:14px;color:var(--mute);margin:6px 0 12px;line-height:1.4;min-height:2.8em}
.card s{color:var(--mute);font-size:14px}
.card .por{font:800 28px/1.1 "Inter Tight",sans-serif;color:var(--deep);margin:2px 0}
.card .parc{font-size:14px;color:var(--mute);margin-bottom:14px}
.card .btn{margin-top:auto;width:100%;padding:14px 16px;font-size:16px}
.prod{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:start;max-width:980px;margin:0 auto;background:var(--card);border:1.5px solid var(--green);border-radius:22px;padding:clamp(16px,3vw,32px);box-shadow:0 10px 30px rgba(11,59,44,.10)}
.pimg{position:relative}
.pimg img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;background:var(--soft);display:block}
.pinfo h3{font-size:clamp(24px,2.6vw,32px)}
.pinfo .who{color:var(--mute);font-size:15px;margin:8px 0 16px;line-height:1.45}
.lbl{font-weight:700;margin:0 0 8px;font-size:15px}
.opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.opt{cursor:pointer}
.opt input{position:absolute;opacity:0;width:1px;height:1px}
.ob{display:grid;gap:2px;text-align:center;border:1.5px solid var(--line);border-radius:14px;padding:12px 6px;background:var(--paper);transition:border-color .15s,background .15s}
.ob b{font:800 18px/1.1 "Inter Tight",sans-serif}
.ob small{font-size:12px;color:var(--mute);line-height:1.3}
.ob em{font-style:normal;font-weight:700;font-size:14px;color:var(--deep)}
.opt input:checked+.ob{border-color:var(--deep);background:var(--soft);box-shadow:inset 0 0 0 1px var(--deep)}
.opt input:focus-visible+.ob{outline:3px solid var(--green);outline-offset:2px}
.sum{margin:18px 0 14px}
.cup{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;font-size:14px;font-weight:600;color:var(--deep)}
.cup .code{background:var(--deep);color:var(--lime);font:800 14px/1 "Inter Tight",sans-serif;letter-spacing:.06em;padding:8px 12px;border-radius:8px;border:1.5px dashed var(--lime)}
.parcbig{font:800 clamp(40px,5vw,52px)/1.05 "Inter Tight",sans-serif;color:var(--deep);margin:4px 0 2px}
.parcbig small{font:700 18px/1 Inter,sans-serif;color:var(--deep)}
.avista{color:var(--mute);font-size:16px}
.avista b{color:var(--ink)}
.eco{display:inline-block;margin-top:8px;background:#fff4d6;color:#7a4b00;font-weight:700;font-size:14px;border-radius:999px;padding:5px 12px;margin-right:6px}
.urg{margin:10px 0 0;text-align:center;font-weight:700;font-size:14px;color:#a3260f}
.ubar{position:sticky;top:0;z-index:20;background:#a3260f;color:#fff;text-align:center;font-weight:700;font-size:14px;padding:9px 12px}
.ubar b{color:#ffe08a}
.sbar{position:fixed;left:0;right:0;bottom:0;z-index:30;display:none;align-items:center;justify-content:space-between;gap:10px;background:var(--deep);color:#f2f7ee;padding:10px max(12px,env(safe-area-inset-left,0px)) calc(10px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 20px rgba(0,0,0,.25)}
.sbar .sp{line-height:1.15}
.sbar .sp b{display:block;font:800 20px/1.1 "Inter Tight",sans-serif;color:var(--lime)}
.sbar .sp small{font-size:12px;color:#cfe0d4}
.sbar .btn{min-height:46px;padding:12px 16px;font-size:15px;white-space:nowrap}
.hoff{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:18px}
.hoff .code{background:var(--lime);color:#0b2a1f;font:800 15px/1 "Inter Tight",sans-serif;letter-spacing:.06em;padding:9px 12px;border-radius:8px}
.hoff .hp{color:#f2f7ee;font-weight:600}
.hoff .hp b{font:800 22px/1 "Inter Tight",sans-serif;color:var(--lime)}
.sum s{color:var(--mute);font-size:15px}
.sum .por{font:800 clamp(32px,3.6vw,40px)/1.05 "Inter Tight",sans-serif;color:var(--deep);margin:2px 0}
.sum .parc{color:var(--mute);font-size:15px}
.frete{display:inline-block;margin-top:8px;background:var(--soft);color:var(--deep);font-weight:700;font-size:14px;border-radius:999px;padding:5px 12px}
.pinfo .btn{width:100%}
.mini{margin:8px 0 0;text-align:center;color:var(--mute);font-size:13px}
.bonus{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.bn{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:22px}
.bn .i{width:52px;height:52px;border-radius:14px;background:var(--deep);display:grid;place-items:center;font-size:24px;margin-bottom:14px}
.bn h3{font-size:19px;line-height:1.25;letter-spacing:-.01em;margin-bottom:6px}
.bn p{margin:0;color:var(--mute);font-size:15.5px;line-height:1.5}
.phases{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;max-width:860px;margin:0 auto}
.ph{background:var(--deep);color:#eef5ea;border-radius:18px;padding:24px}
.ph small{display:inline-block;color:var(--lime);font-weight:700;font-size:13px;letter-spacing:.06em;text-transform:uppercase;margin-bottom:8px}
.ph h3{font-size:22px;margin-bottom:6px}
.ph p{margin:0;color:#cfe0d4;font-size:15.5px}
.info{max-width:860px;margin:16px auto 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.info div{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px;font-size:15px;color:var(--mute)}
.info b{display:block;color:var(--ink);font-size:16px;margin-bottom:2px}
.cta3{margin-top:30px;display:grid;justify-items:center;gap:10px;text-align:center}
.when{color:var(--mute);font-size:14px}
.state{background:var(--soft);border:1.5px solid var(--green);border-radius:16px;padding:26px 22px;text-align:center;max-width:640px;margin:0 auto}
.state h2{font-size:clamp(24px,3vw,30px);margin-bottom:8px}
.state p{margin:0 0 14px;color:var(--mute)}
footer{background:#e9eee6;color:var(--mute);font-size:13px;line-height:1.55}
footer .wrap{display:grid;gap:8px}
footer b{color:var(--ink)}
@media(max-width:1000px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){
.prod{grid-template-columns:minmax(0,1fr)}
.pimg{max-width:420px;margin:0 auto;width:100%}
.hero .wrap{grid-template-columns:minmax(0,1fr);gap:14px}
.portrait{order:-1;gap:8px}
.ring{width:min(46vw,190px)}
.ring img{border-width:4px}
.portrait p{font-size:13px}
.bonus,.phases,.info{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:560px){
.sbar:not([hidden]){display:flex}
.parcbig{font-size:34px}
.parcbig small{font-size:15px}
.parcbig span{white-space:nowrap}
.ob em{font-size:12.5px}
.ob small{font-size:11px}
.ubar{font-size:12.5px;padding:7px 10px}
body{padding-bottom:76px}
.hero{padding-top:calc(env(safe-area-inset-top,0px) + 22px)}
.hero h1{font-size:clamp(25px,7vw,30px);line-height:1.18;margin:12px 0 10px}
.sub{font-size:15px;line-height:1.5}
.hero .btn,.cta3 .btn{width:100%}
.date{font-size:13px;padding:5px 12px}
.grid{grid-template-columns:minmax(0,1fr)}
.card{display:grid;grid-template-columns:110px minmax(0,1fr);gap:4px 14px;text-align:left;align-items:start}
.card img{grid-row:span 5;margin:0;align-self:start;height:auto}
.card .who{min-height:0;margin:2px 0 6px}
.card .btn{grid-column:1/-1;margin-top:10px}
.cd b{font-size:22px}
}
@media(prefers-reduced-motion:no-preference){.flow{stroke-dasharray:10 18;animation:flow 8s linear infinite}@keyframes flow{to{stroke-dashoffset:-280}}}
</style>
</head>
<body>

<div class="ubar" data-on>⏰ Oferta exclusiva da aula termina em <b data-cdtxt></b> · cupom LIVEDRW já aplicado</div>

<section class="hero band">
  <div class="wrap">
    <div>
      <span class="date">Oferta exclusiva da aula · <b>só até sábado, 19/12 às 23h59</b></span>
      <h1>Você viu na aula o método em 2 fases. <em>Agora é a sua vez</em> de cuidar do seu segundo cérebro.</h1>
      <p class="sub" data-on>Só para quem assistiu: 10% de desconto no Protocolo VermeFree Adulto, em 1, 2 ou 3 kits, com o manual da desparasitação de brinde e óleo de alho para os 20 primeiros pedidos.</p>
      <p class="sub" data-pre hidden>A oferta exclusiva abre durante a aula ao vivo, na quinta, 17/12. Fique no grupo e na aula para receber o link.</p>
      <div class="hoff" data-on><span class="code">CUPOM LIVEDRW · 10% OFF</span><span class="hp">a partir de <b>3x de __PARC1__</b> sem juros</span></div>
      <div class="cd" data-cd data-on aria-label="Tempo até o fim da oferta"><div><b data-d>00</b><span>dias</span></div><div><b data-h>00</b><span>horas</span></div><div><b data-m>00</b><span>min</span></div><div><b data-s>00</b><span>seg</span></div></div>
      <a class="btn" href="#protocolos" data-on>QUERO APROVEITAR A OFERTA</a>
      <div class="note" data-on>Desconto já aplicado no botão · 3x sem juros no cartão ou Pix</div>
    </div>
    <div class="portrait">
      <div class="ring">
        <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="none" stroke="#c6f24e" stroke-width=".6" opacity=".5"/><circle class="flow" cx="50" cy="50" r="48" fill="none" stroke="#c6f24e" stroke-width="1.2" stroke-linecap="round"/></svg>
        <img src="https://cdn.shopify.com/s/files/1/0827/3267/9387/files/live-oferta-medico-circ.jpg?v=1796666525&width=720" alt="Médico que deu a aula, de jaleco branco" width="360" height="360">
      </div>
      <p><b>Quem deu a aula</b>Médico especialista em saúde intestinal e desparasitação natural, em parceria com a VermeFree</p>
    </div>
  </div>
</section>

<section class="band" id="protocolos">
  <div class="wrap">
    <div class="state" data-pre hidden><h2>A oferta abre durante a aula</h2><p>Quinta-feira, 17/12. Aula ao vivo às 20h30 (horário de Brasília). O link chega no grupo e no WhatsApp.</p></div>
    <div class="state" data-off hidden><h2>A oferta da aula terminou</h2><p>O desconto exclusivo valeu até sábado, 19/12 às 23h59. Os protocolos continuam no site da VermeFree.</p><a class="btn dark" href="https://vermefree.com.br/">Ir para o site da VermeFree</a></div>
    <div data-on>
      <div class="sec-h">
        <h2>Garanta o seu protocolo</h2>
        <p>Escolha quantos kits quer levar: 1 kit por pessoa. O desconto de 10% entra sozinho quando você clica no botão.</p>
      </div>
      __CARDS__
    </div>
  </div>
</section>

<section class="band" style="background:var(--card);border-top:1px solid var(--line)" data-on>
  <div class="wrap">
    <div class="sec-h"><h2>O que vem junto, só nesta oferta</h2></div>
    <div class="bonus">
      <div class="bn"><div class="i">🏷️</div><h3>10% de desconto</h3><p>No Protocolo VermeFree Adulto, em 1, 2 ou 3 kits, já aplicado no botão de compra. Vale até sábado, 19/12 às 23h59.</p></div>
      <div class="bn"><div class="i">📘</div><h3>Manual da desparasitação</h3><p>O manual da desparasitação em PDF, de brinde em todo pedido da oferta.</p></div>
      <div class="bn"><div class="i">🧄</div><h3>Óleo de alho de brinde</h3><p>Para os 20 primeiros pedidos da oferta, 1 por pedido, enviado junto com o protocolo.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-h"><h2>O método em 2 fases</h2><p>O que o médico mostrou na aula: a ordem faz toda a diferença.</p></div>
    <div class="phases">
      <div class="ph"><small>Fase 1 · 15 dias</small><h3>Preparar o corpo</h3><p>Primeiro o corpo é preparado, com apoio ao fígado.</p></div>
      <div class="ph"><small>Fase 2 · 15 dias</small><h3>Limpar o intestino</h3><p>Depois vem a limpeza do intestino, com o app avisando cada dose.</p></div>
    </div>
    <div class="info">
      <div><b>Pagamento</b>3x sem juros no cartão, ou à vista no Pix.</div>
      <div><b>Entrega</b>Enviado em até 3 dias úteis. Frete grátis acima de R$ 299.</div>
      <div><b>Garantia de 7 dias</b>Você tem 7 dias depois de receber para desistir, com o produto lacrado.</div>
      <div><b>Ficou com dúvida?</b>Uma pessoa de verdade responde no <a href="https://wa.me/553131573845?text=Ol%C3%A1%2C%20vim%20da%20aula%20e%20tenho%20uma%20d%C3%BAvida" target="_blank" rel="noopener">WhatsApp</a>, em até 4h úteis.</div>
    </div>
    <div class="cta3" data-on>
      <a class="btn" href="#protocolos">GARANTIR MEU PROTOCOLO</a>
      <div class="when">Oferta exclusiva da aula · termina sábado, 19/12 às 23h59 (horário de Brasília)</div>
    </div>
  </div>
</section>

<div class="sbar" data-on><div class="sp"><b data-sparc>3x de __PARC1__</b><small>sem juros · acaba em <span data-cdtxt></span></small></div><a class="btn" href="#protocolos">QUERO</a></div>

<footer class="band" style="padding-block:28px">
  <div class="wrap">
    <div><b>VermeFree</b> · <a href="https://vermefree.com.br/policies/privacy-policy" style="color:inherit">Política de Privacidade</a></div>
    <div>O conteúdo da aula é educativo e não substitui consulta médica. Gestantes, lactantes e pessoas em uso de medicação contínua devem consultar um profissional de saúde antes de iniciar qualquer protocolo.</div>
  </div>
</footer>

<script>
(function(){
  var INI=new Date('2026-12-17T21:00:00-03:00').getTime(), FIM=new Date('2026-12-19T23:59:59-03:00').getTime();
  var previa=/[?&]previa=1/.test(location.search);
  var all=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
  var q=function(s){return document.querySelector(s)};
  function show(sel,on){all(sel).forEach(function(e){e.hidden=!on})}
  function pad(n){return (n<10?'0':'')+n}
  function fase(){var t=Date.now(); if(t>=FIM) return 'off'; if(t<INI && !previa) return 'pre'; return 'on'}
  function tick(){
    var f=fase();
    show('[data-on]',f==='on'); show('[data-pre]',f==='pre'); show('[data-off]',f==='off');
    if(f!=='on') return f!=='off';
    var s=Math.max(0,Math.floor((FIM-Date.now())/1000));
    q('[data-d]').textContent=pad(Math.floor(s/86400));
    q('[data-h]').textContent=pad(Math.floor(s%86400/3600));
    q('[data-m]').textContent=pad(Math.floor(s%3600/60));
    q('[data-s]').textContent=pad(s%60);
    var txt=(Math.floor(s/86400)>0?Math.floor(s/86400)+'d ':'')+pad(Math.floor(s%86400/3600))+'h '+pad(Math.floor(s%3600/60))+'min '+pad(s%60)+'s';
    all('[data-cdtxt]').forEach(function(e){e.textContent=txt});
    return true;
  }
  if(tick()){var t=setInterval(function(){if(!tick())clearInterval(t)},1000);}
  var buy=q('[data-buy]');
  function sel(){var r=q('input[name=kits]:checked'); if(!r||!buy) return;
    q('[data-xfull]').textContent='de '+r.dataset.full; q('[data-xpor]').textContent=r.dataset.por; q('[data-xparc]').textContent=r.dataset.parc;
    q('[data-xfrete]').hidden=r.dataset.frete!=='1'; q('[data-xeco]').textContent=r.dataset.eco;
    var sp=q('[data-sparc]'); if(sp) sp.textContent='3x de '+r.dataset.parc;
    buy.href='https://vermefree.com.br/cart/48772143415515:'+r.value+'?discount=LIVEDRW&attributes%5Borigem%5D=live2-drwilliam';}
  all('input[name=kits]').forEach(function(i){i.addEventListener('change',sel)}); sel();
  if(buy) buy.addEventListener('click',function(){var r=q('input[name=kits]:checked');
    try{fbq('track','InitiateCheckout',{content_name:'Protocolo VermeFree Adulto',num_items:+(r?r.value:1),currency:'BRL'})}catch(e){}
    var u=new URL(buy.href), qs=new URLSearchParams(location.search);
    ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){if(qs.get(k))u.searchParams.set(k,qs.get(k))});
    buy.href=u.toString();});
})();
</script>
</body>
</html>
'''
HTML = HTML.replace("__PARC1__", brl((p1 + 1) // 3))
open(OUT, "w").write(HTML.replace("__CARDS__", cards))
print("ok", OUT)
