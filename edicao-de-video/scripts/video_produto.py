#!/usr/bin/env python3
"""Vídeo animado de produto (10-15 s) a partir de imagens estáticas.

Cena A (imagem hero, zoom lento) -> cena B (imagem do grupo, zoom lento) -> cartão final
(produto + logo, últimos 2 s). Dois textos na tela, trilha sintetizada (sem direitos).

Uso:
  python3 video_produto.py --hero A.png --grupo B.png --final C.png --logo LOGO.png \
      --texto1 "..." --texto2 "..." --cor "#1f5c2e" --saida OUT.mp4 [--w 1080 --h 1920] [--dur 13]
"""
import argparse, subprocess
from PIL import Image, ImageColor, ImageDraw, ImageFont

FPS = 30
FONTE = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"


def cobrir(im, w, h, zoom=1.0, cy=0.5):
    s = max(w / im.width, h / im.height) * zoom
    r = im.resize((round(im.width * s), round(im.height * s)), Image.BILINEAR)
    x = (r.width - w) // 2
    y = int((r.height - h) * cy)
    return r.crop((x, y, x + w, y + h))


def caixa_texto(txt, largura_max, tam, cor, fundo="#ffffff"):
    f = ImageFont.truetype(FONTE, tam)
    while f.getlength(txt) > largura_max - 2 * int(tam * 0.9) and tam > 20:
        tam -= 2
        f = ImageFont.truetype(FONTE, tam)
    pad_x, pad_y = int(tam * 0.9), int(tam * 0.55)
    tw = int(f.getlength(txt))
    asc, desc = f.getmetrics()
    bw, bh = tw + 2 * pad_x, asc + desc + 2 * pad_y
    im = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, bw - 1, bh - 1), radius=bh // 2, fill=ImageColor.getrgb(fundo) + (240,))
    d.text((pad_x, pad_y), txt, font=f, fill=cor)
    return im


def quadro_q(im, W, zoom, bg, frac=0.80, pena=70):
    """Quadrado: imagem reduzida, ancorada embaixo, bordas esfumadas sobre a cor do fundo."""
    S = int(W * frac * zoom)
    sq = cobrir(im, S, S)
    m = Image.new("L", (S, S), 255)
    d = ImageDraw.Draw(m)
    for k in range(pena):
        v = int(255 * k / pena)
        d.rectangle((k, k, S - 1 - k, S + 10), outline=v)
    base = Image.new("RGB", (W, W), bg)
    base.paste(sq, ((W - S) // 2, W - S), m)
    return base


def ease(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)


def colar(base, img, cx, y, alpha):
    if alpha <= 0:
        return
    if alpha < 1:
        img = img.copy()
        a = img.getchannel("A").point(lambda v: int(v * alpha))
        img.putalpha(a)
    base.alpha_composite(img, (int(cx - img.width / 2), int(y)))


def main():
    ap = argparse.ArgumentParser()
    for k in ("hero", "grupo", "final", "logo", "texto1", "texto2", "saida"):
        ap.add_argument("--" + k, required=True)
    ap.add_argument("--cor", default="#1f5c2e")
    ap.add_argument("--cor1", default=None, help="cor do texto 1 (padrão: --cor)")
    ap.add_argument("--caixa1", default="#ffffff", help="cor da caixa do texto 1")
    ap.add_argument("--w", type=int, default=1080)
    ap.add_argument("--h", type=int, default=1920)
    ap.add_argument("--dur", type=float, default=13.0)
    a = ap.parse_args()
    W, H, D = a.w, a.h, a.dur
    quadrado = W == H

    hero = Image.open(a.hero).convert("RGB")
    grupo = Image.open(a.grupo).convert("RGB")
    final = Image.open(a.final).convert("RGB")
    logo = Image.open(a.logo).convert("RGBA")
    cor_fundo = final.getpixel((10, 10))

    lw = int(W * (0.34 if quadrado else 0.40))
    logo_s = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    lw2 = int(W * 0.55)
    logo_g = logo.resize((lw2, int(logo.height * lw2 / logo.width)), Image.LANCZOS)
    t1 = caixa_texto(a.texto1, int(W * 0.9), 60 if not quadrado else 52, a.cor1 or a.cor, a.caixa1)
    t2 = caixa_texto(a.texto2, int(W * 0.9), 52 if not quadrado else 44, a.cor)

    # tempos
    fim_a = D * 0.45          # troca hero -> grupo
    ini_final = D - 2.0       # cartão final = últimos 2 s
    xf = 0.5                  # duração das transições

    if quadrado:
        y_logo, y_t1, y_t2 = int(H * 0.03), int(H * 0.165), int(H * 0.26)
    else:
        y_logo, y_t1, y_t2 = int(H * 0.06), int(H * 0.15), int(H * 0.215)
    bg_a, bg_b = hero.getpixel((10, 10)), grupo.getpixel((10, 10))

    # cartão final pré-montado
    card = Image.new("RGBA", (W, H), cor_fundo + (255,))
    ps = int(min(W, H) * (0.62 if quadrado else 0.80))
    prod = cobrir(final, ps, ps, zoom=1.0).convert("RGBA")
    m = Image.new("L", (ps, ps), 255)
    dm = ImageDraw.Draw(m)
    pena = int(ps * 0.12)
    for k in range(pena):
        dm.rectangle((k, k, ps - 1 - k, ps - 1 - k), outline=int(255 * k / pena))
    prod.putalpha(m)
    if quadrado:
        card.alpha_composite(logo_g, ((W - logo_g.width) // 2, int(H * 0.05)))
        card.alpha_composite(prod, ((W - ps) // 2, int(H * 0.05) + logo_g.height + 20))
    else:
        card.alpha_composite(logo_g, ((W - logo_g.width) // 2, int(H * 0.12)))
        card.alpha_composite(prod, ((W - ps) // 2, int(H * 0.12) + logo_g.height + 80))

    n = int(round(D * FPS))
    enc = subprocess.Popen([
        "ffmpeg", "-v", "error", "-y",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-f", "lavfi", "-t", str(D), "-i",
        # trilha: acorde suave (C maj9) com leve tremolo e fade
        "aevalsrc='0.05*(sin(2*PI*130.81*t)+0.8*sin(2*PI*196*t)+0.7*sin(2*PI*246.94*t)+0.5*sin(2*PI*293.66*t))*(0.8+0.2*sin(2*PI*0.25*t))|"
        "0.05*(sin(2*PI*130.81*t+0.3)+0.8*sin(2*PI*196*t+0.2)+0.7*sin(2*PI*246.94*t+0.1)+0.5*sin(2*PI*329.63*t))*(0.8+0.2*sin(2*PI*0.25*t+1))':s=48000",
        "-af", f"afade=t=in:d=0.8,afade=t=out:st={D-1.2}:d=1.2,lowpass=f=1800",
        "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", a.saida,
    ], stdin=subprocess.PIPE)

    for i in range(n):
        t = i / FPS
        za = 1.0 + 0.10 * (t / fim_a)
        fa = (quadro_q(hero, W, za / 1.1 + 0.09, bg_a) if quadrado else cobrir(hero, W, H, za, 0.5)).convert("RGBA")
        if t >= fim_a - xf:
            tb = max(0.0, t - (fim_a - xf))
            zb = 1.0 + 0.08 * tb / (D - fim_a)
            fb = (quadro_q(grupo, W, zb / 1.08 + 0.07, bg_b) if quadrado else cobrir(grupo, W, H, zb, 0.5)).convert("RGBA")
            frame = Image.blend(fa, fb, ease((t - (fim_a - xf)) / xf)) if t < fim_a else fb
        else:
            frame = fa
        # logo pequeno o tempo todo antes do cartão final (marca nos primeiros 5 s)
        colar(frame, logo_s, W / 2, y_logo + 20 * (1 - ease(t / 0.5)), ease(t / 0.4))
        # texto 1 entra em 0,2 s (gancho no primeiro segundo); texto 2 entra no meio
        colar(frame, t1, W / 2, y_t1 + 30 * (1 - ease((t - 0.2) / 0.4)), ease((t - 0.2) / 0.4))
        t2_ini = fim_a - 0.8
        colar(frame, t2, W / 2, y_t2 + 30 * (1 - ease((t - t2_ini) / 0.4)), ease((t - t2_ini) / 0.4))
        if t >= ini_final - xf:
            frame = Image.blend(frame, card, ease((t - (ini_final - xf)) / xf))
        enc.stdin.write(frame.convert("RGB").tobytes())
    enc.stdin.close()
    enc.wait()
    print(a.saida, f"{W}x{H}", f"{D}s")


if __name__ == "__main__":
    main()
