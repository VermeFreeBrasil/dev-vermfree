"""Peças de edição do Protocolo ciclo fisiológico (Botanika, Dr. William).

Gera em entregas-botanika/pecas/:
  - lower third do Dr. William (PNG transparente + MOV com alfa animado)
  - cards dos kits 30/60/90 (PNG transparente, 9:16 e 4:5)
  - end card (PNG + MP4 de 2,5 s, 9:16, 4:5 e 16:9)
  - template de legenda (estilo .ass + prévia)

Logo e fotos dos potes são opcionais: sem eles o script desenha um
logotipo em texto e potes ilustrados. Para usar os arquivos reais, coloque
PNG com fundo transparente em entregas-botanika/marca/ com estes nomes:
  logo.png   hair.png   trimg.png
e rode de novo:  python3 edicao-de-video/scripts/botanika_pecas.py
"""
import os
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
MARCA = os.path.join(ROOT, "entregas-botanika", "marca")
OUT = os.path.join(ROOT, "entregas-botanika", "pecas")

# ---- textos editáveis ------------------------------------------------------
NOME = "Dr. William"
CARGO = "Médico · CRM 00000-UF"          # trocar pelo CRM real
PROTOCOLO = "Protocolo ciclo fisiológico"
CTA = "Escolha o seu kit"
AVISO = "Suplemento alimentar. Não é medicamento."
KITS = [
    ("30", "1 Hair + 1 Tri[Mg]", "10% OFF", "+ frete grátis"),
    ("60", "2 Hair + 2 Tri[Mg]", "15% OFF", ""),
    ("90", "3 Hair + 3 Tri[Mg]", "18% OFF", ""),
]

# ---- paleta provisória (trocar pelas cores do manual da marca) -------------
VERDE = (31, 61, 43)
VERDE_CLARO = (143, 169, 138)
CREME = (244, 239, 230)
DOURADO = (200, 169, 106)
BRANCO = (255, 255, 255)

F = "/usr/share/fonts/opentype/inter/"
def font(peso, tam):
    return ImageFont.truetype(F + {"b": "Inter-Bold.otf", "x": "Inter-ExtraBold.otf",
                                   "s": "Inter-SemiBold.otf", "m": "Inter-Medium.otf",
                                   "r": "Inter-Regular.otf"}[peso], tam)

FORMATOS = {"916": (1080, 1920), "45": (1080, 1350), "169": (1920, 1080)}


def carregar(nome):
    p = os.path.join(MARCA, nome)
    return Image.open(p).convert("RGBA") if os.path.exists(p) else None


def logo(altura, cor=VERDE):
    img = carregar("logo.png")
    if img:
        r = altura / img.height
        return img.resize((int(img.width * r), altura), Image.LANCZOS)
    f = font("x", int(altura * 0.9))
    w = int(f.getlength("botanika")) + 10
    im = Image.new("RGBA", (w, altura), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((0, altura // 2), "botanika", font=f, fill=cor, anchor="lm")
    return im


def pote(tipo, altura):
    img = carregar(f"{tipo}.png")
    if img:
        r = altura / img.height
        return img.resize((int(img.width * r), altura), Image.LANCZOS)
    w = int(altura * 0.62)
    s = 4
    im = Image.new("RGBA", (w * s, altura * s), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    W, H = w * s, altura * s
    tampa = int(H * 0.16)
    d.rounded_rectangle((W * .08, 0, W * .92, tampa), radius=W * .05, fill=(40, 40, 40))
    corpo = VERDE if tipo == "hair" else (58, 84, 66)
    d.rounded_rectangle((0, tampa - s * 4, W, H), radius=W * .12, fill=corpo)
    d.rounded_rectangle((W * .08, H * .34, W * .92, H * .80), radius=W * .05, fill=CREME)
    rot = "Hair" if tipo == "hair" else "Tri[Mg]"
    f = font("x", int(W * (.24 if tipo == "hair" else .18)))
    d.text((W / 2, H * .52), rot, font=f, fill=VERDE, anchor="mm")
    d.text((W / 2, H * .68), "botanika", font=font("s", int(W * .1)), fill=VERDE_CLARO, anchor="mm")
    return im.resize((w, altura), Image.LANCZOS)


def sombra(im, raio=18, opac=90):
    a = im.split()[3].point(lambda v: v * opac // 255)
    sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
    sh.putalpha(a)
    pad = raio * 3
    base = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    base.paste(sh, (pad, pad + raio // 2), sh)
    base = base.filter(ImageFilter.GaussianBlur(raio))
    base.alpha_composite(im, (pad, pad))
    return base


def potes(n_cada, altura):
    """1 de cada: lado a lado. 2 ou 3 de cada: Hair atrás e Tri[Mg] na frente."""
    if n_cada == 1:
        h, t = pote("hair", altura), pote("trimg", altura)
        gap = int(altura * 0.06)
        im = Image.new("RGBA", (h.width + t.width + gap, altura), (0, 0, 0, 0))
        im.alpha_composite(h, (0, 0))
        im.alpha_composite(t, (h.width + gap, 0))
        return im
    ph = int(altura * 0.72)
    h, t = pote("hair", ph), pote("trimg", ph)
    passo = int(h.width * 0.88)
    w = passo * (n_cada - 1) + h.width + int(h.width * 0.45)
    im = Image.new("RGBA", (w, altura), (0, 0, 0, 0))
    for i in range(n_cada):
        im.alpha_composite(h, (i * passo, 0))
    for i in range(n_cada):
        im.alpha_composite(sombra(t, 8, 70), (int(h.width * 0.45) + i * passo - 24, altura - ph - 24))
    return im


# ---- lower third -----------------------------------------------------------
def lower_third(fmt):
    W, H = FORMATOS[fmt]
    esc = {"916": 1.25, "45": 1.15, "169": 1.1}[fmt]
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    fn, fc = font("x", int(56 * esc)), font("m", int(32 * esc))
    tw = max(fn.getlength(NOME), fc.getlength(CARGO))
    pad = int(36 * esc)
    bw, bh = int(tw + pad * 2 + 14 * esc), int(150 * esc)
    x0 = int(60 * esc) if fmt == "169" else (W - bw) // 2
    y0 = {"916": 1180, "45": 860, "169": 760}[fmt]
    card = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle((0, 0, bw - 1, bh - 1), radius=int(22 * esc), fill=CREME + (245,))
    d.rounded_rectangle((0, 0, int(14 * esc), bh - 1), radius=int(7 * esc), fill=VERDE)
    d.text((pad + 14 * esc, bh * .38), NOME, font=fn, fill=VERDE, anchor="lm")
    d.text((pad + 14 * esc, bh * .74), CARGO, font=fc, fill=(80, 96, 84), anchor="lm")
    im.alpha_composite(sombra(card, 14, 70), (x0 - 42, y0 - 42))
    return im, (x0, y0, bw, bh)


# ---- card de kit -----------------------------------------------------------
def card_kit(fmt, kit):
    dias, comp, off, extra = kit
    W, H = FORMATOS[fmt]
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    cw = int(W * 0.84)
    ch = int(cw * 0.62)
    card = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle((0, 0, cw - 1, ch - 1), radius=40, fill=CREME + (248,))
    d.rounded_rectangle((0, 0, cw - 1, 120), radius=40, fill=VERDE)
    d.rectangle((0, 80, cw - 1, 120), fill=VERDE)
    d.text((44, 60), f"Kit {dias} dias", font=font("x", 60), fill=BRANCO, anchor="lm")
    if dias == "90":
        tag = "mais completo"
        tf = font("b", 28)
        tw = tf.getlength(tag) + 40
        d.rounded_rectangle((cw - 44 - tw, 36, cw - 44, 84), radius=24, fill=DOURADO)
        d.text((cw - 44 - tw / 2, 60), tag, font=tf, fill=VERDE, anchor="mm")
    n = int(dias) // 30
    ps = potes(n, int(ch * 0.50))
    if ps.width > cw * 0.50:
        r = cw * 0.50 / ps.width
        ps = ps.resize((int(ps.width * r), int(ps.height * r)), Image.LANCZOS)
    card.alpha_composite(sombra(ps, 10, 60), (40 - 30, 120 + (ch - 120 - ps.height) // 2 - 30))
    tx = int(cw * 0.56)
    d.text((tx, ch * .36), comp, font=font("s", 34), fill=VERDE, anchor="lm")
    d.text((tx, ch * .58), off, font=font("x", 92), fill=VERDE, anchor="lm")
    if extra:
        d.text((tx, ch * .78), extra, font=font("b", 36), fill=(150, 110, 50), anchor="lm")
    y = {"916": 960, "45": 640, "169": 0}[fmt]
    im.alpha_composite(sombra(card, 18, 80), ((W - cw) // 2 - 54, y - 54))
    return im


def card_kit_169(kit):
    W, H = FORMATOS["169"]
    base = card_kit("916", kit)
    box = base.getbbox()
    c = base.crop(box)
    r = 560 / c.height
    c = c.resize((int(c.width * r), 560), Image.LANCZOS)
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    im.alpha_composite(c, (W - c.width - 40, H - c.height - 30))
    return im


# ---- end card --------------------------------------------------------------
def end_card(fmt):
    W, H = FORMATOS[fmt]
    im = Image.new("RGBA", (W, H), CREME + (255,))
    d = ImageDraw.Draw(im)
    # folhas decorativas suaves
    deco = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    dd = ImageDraw.Draw(deco)
    for cx, cy, rr in [(W * .05, H * .1, W * .28), (W * .98, H * .92, W * .34)]:
        dd.ellipse((cx - rr, cy - rr * .5, cx + rr, cy + rr * .5), fill=VERDE_CLARO + (60,))
    im.alpha_composite(deco.filter(ImageFilter.GaussianBlur(30)))
    vert = fmt != "169"
    if vert:
        lg = logo(int(W * .085))
        y = {"916": 230, "45": 120}[fmt]
        im.alpha_composite(lg, ((W - lg.width) // 2, y))
        ps = potes(1, int(H * (.36 if fmt == "916" else .34)))
        py = y + lg.height + (90 if fmt == "916" else 50)
        im.alpha_composite(sombra(ps, 24, 90), ((W - ps.width) // 2 - 72, py - 72))
        ty = py + ps.height + (110 if fmt == "916" else 70)
        cx = W // 2
        d = ImageDraw.Draw(im)
        d.text((cx, ty), PROTOCOLO, font=font("x", 62), fill=VERDE, anchor="mm")
        d.text((cx, ty + 80), "Hair + Tri[Mg] · 30, 60 ou 90 dias", font=font("m", 40), fill=(70, 90, 76), anchor="mm")
        by = ty + 200
        bf = font("x", 50)
        bw = bf.getlength(CTA) + 120
        d.rounded_rectangle((cx - bw / 2, by - 54, cx + bw / 2, by + 54), radius=54, fill=VERDE)
        d.text((cx, by), CTA, font=bf, fill=BRANCO, anchor="mm")
        d.text((cx, H - 60), AVISO, font=font("r", 26), fill=(110, 120, 112), anchor="mm")
    else:
        ps = potes(1, 560)
        im.alpha_composite(sombra(ps, 24, 90), (150 - 72, (H - ps.height) // 2 - 72))
        x = 960
        lg = logo(92)
        im.alpha_composite(lg, (x, 250))
        d = ImageDraw.Draw(im)
        d.text((x, 440), PROTOCOLO, font=font("x", 64), fill=VERDE, anchor="lm")
        d.text((x, 520), "Hair + Tri[Mg] · 30, 60 ou 90 dias", font=font("m", 40), fill=(70, 90, 76), anchor="lm")
        bf = font("x", 48)
        bw = bf.getlength(CTA) + 110
        d.rounded_rectangle((x, 600, x + bw, 704), radius=52, fill=VERDE)
        d.text((x + bw / 2, 652), CTA, font=bf, fill=BRANCO, anchor="mm")
        d.text((W // 2, H - 44), AVISO, font=font("r", 24), fill=(110, 120, 112), anchor="mm")
    return im


# ---- legenda ---------------------------------------------------------------
ASS = """[Script Info]
ScriptType: v4.00+
PlayResX: {w}
PlayResY: {h}

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Fala,Inter ExtraBold,{fs},&H00FFFFFF,&H00FFFFFF,&H002B3D1F,&H802B3D1F,-1,0,0,0,100,100,0,0,1,{ol},0,2,80,80,{mv},1
Style: Destaque,Inter ExtraBold,{fs},&H006AA9C8,&H006AA9C8,&H002B3D1F,&H802B3D1F,-1,0,0,0,100,100,0,0,1,{ol},0,2,80,80,{mv},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,0:00:00.00,0:00:01.20,Fala,,0,0,0,,Acorda cansada,
Dialogue: 0,0:00:01.20,0:00:02.40,Fala,,0,0,0,,passa o dia {{\\c&H006AA9C8&}}sem ânimo{{\\c&H00FFFFFF&}}
"""


def legenda_preview(fmt):
    W, H = FORMATOS[fmt]
    im = Image.new("RGBA", (W, H), (120, 124, 120, 255))
    d = ImageDraw.Draw(im)
    d.text((W // 2, H * .35), "[imagem do Dr. William]", font=font("m", 40), fill=(200, 200, 200), anchor="mm")
    fs = 64 if fmt != "169" else 58
    y = {"916": 1500, "45": 1080, "169": 930}[fmt]
    f = font("x", fs)
    partes = [("passa o dia ", BRANCO), ("sem ânimo", DOURADO)]
    tw = sum(f.getlength(t) for t, _ in partes)
    x = (W - tw) / 2
    for t, c in partes:
        d.text((x, y), t, font=f, fill=c, anchor="ls", stroke_width=6, stroke_fill=VERDE)
        x += f.getlength(t)
    return im


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    for sub in ["lower-third", "kits", "end-card", "legenda"]:
        os.makedirs(os.path.join(OUT, sub), exist_ok=True)
    for fmt in FORMATOS:
        lt, _ = lower_third(fmt)
        p = os.path.join(OUT, "lower-third", f"lower_third_{fmt}.png")
        lt.save(p)
        # MOV com alfa: entra deslizando 0,4 s, fica 3,2 s, sai 0,4 s
        W, H = FORMATOS[fmt]
        mov = p.replace(".png", ".mov")
        run(["ffmpeg", "-y", "-loop", "1", "-t", "4", "-i", p, "-filter_complex",
             f"color=c=black@0:s={W}x{H}:d=4,format=rgba[bg];"
             f"[0]format=rgba,fade=in:st=0:d=0.4:alpha=1,fade=out:st=3.6:d=0.4:alpha=1[l];"
             f"[bg][l]overlay=x='if(lt(t,0.4),-80+200*t,0)':y=0:format=auto,format=argb",
             "-c:v", "qtrle", "-r", "30", mov])
        for kit in KITS:
            img = card_kit_169(kit) if fmt == "169" else card_kit(fmt, kit)
            img.save(os.path.join(OUT, "kits", f"kit_{kit[0]}_{fmt}.png"))
        ec = end_card(fmt)
        ep = os.path.join(OUT, "end-card", f"end_card_{fmt}.png")
        ec.convert("RGB").save(ep)
        run(["ffmpeg", "-y", "-loop", "1", "-t", "2.5", "-i", ep, "-f", "lavfi", "-t", "2.5",
             "-i", "anullsrc=r=48000:cl=stereo", "-vf",
             "scale=iw:ih,zoompan=z='1+0.02*on/75':d=75:s=" + f"{W}x{H}" + ":fps=30,fade=in:st=0:d=0.25",
             "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-c:a", "aac", "-shortest",
             ep.replace(".png", ".mp4")])
        fs = 64 if fmt != "169" else 58
        mv = {"916": 420, "45": 270, "169": 150}[fmt]
        with open(os.path.join(OUT, "legenda", f"estilo_legenda_{fmt}.ass"), "w") as fh:
            fh.write(ASS.format(w=W, h=H, fs=fs, ol=6, mv=mv))
        legenda_preview(fmt).convert("RGB").save(os.path.join(OUT, "legenda", f"previa_legenda_{fmt}.png"))
    print("ok:", OUT)


if __name__ == "__main__":
    main()
