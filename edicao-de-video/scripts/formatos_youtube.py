#!/usr/bin/env python3
"""Gera os 3 formatos de anúncio do YouTube (Demand Gen) a partir de um vídeo vertical.

Saídas, a partir de um vídeo 9:16:
  <nome>_vertical_1080x1920.mp4    o vídeo como está (normalizado para 1080x1920)
  <nome>_horizontal_1920x1080.mp4  faixa esquerda 656 | vídeo 608 | faixa direita 656
  <nome>_quadrado_1080x1080.mp4    recorte do vídeo vertical, sem faixas

Uso:
  python3 formatos_youtube.py VIDEO.mp4 --esq FAIXA_ESQ.png --dir FAIXA_DIR.png \
      --saida PASTA [--nome NOME] [--recorte-y 0.40]

--recorte-y é a posição vertical do recorte do quadrado (0 = topo, 1 = base);
o padrão 0.40 fica um pouco acima do centro, onde costumam estar rosto e produto.
As faixas podem ter qualquer tamanho: são redimensionadas e cortadas no centro
para 656x1080.
"""
import argparse
import json
import pathlib
import subprocess
import sys

W_FAIXA, H = 656, 1080
W_CENTRO = 608
ENC = ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
       "-r", "30", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart"]


def run(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"ffmpeg falhou:\n{r.stderr[-2000:]}")


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                          "stream=codec_type,width,height:format=duration",
                          "-of", "json", str(path)], capture_output=True, text=True, check=True)
    return json.loads(out.stdout)


def tem_audio(info):
    return any(s.get("codec_type") == "audio" for s in info["streams"])


def audio_args(info):
    # Garante uma faixa de áudio (silenciosa se o vídeo não tiver), exigida pelo YouTube.
    if tem_audio(info):
        return [], "0:a:0"
    return ["-f", "lavfi", "-i", "anullsrc=channel_layout=stereo:sample_rate=48000"], None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--esq", required=True)
    ap.add_argument("--dir", required=True)
    ap.add_argument("--saida", required=True)
    ap.add_argument("--nome")
    ap.add_argument("--recorte-y", type=float, default=0.40)
    a = ap.parse_args()

    src = pathlib.Path(a.video)
    out = pathlib.Path(a.saida)
    out.mkdir(parents=True, exist_ok=True)
    nome = a.nome or src.stem
    info = probe(src)
    dur = float(info["format"]["duration"])
    if dur < 10:
        print(f"AVISO: {src.name} tem {dur:.1f}s; o YouTube exige pelo menos 10s.")

    extra, amap = audio_args(info)
    n_extra = 1 if extra else 0

    def amap_for(idx_silencio):
        return ["-map", amap] if amap else ["-map", f"{idx_silencio}:a:0", "-shortest"]

    # Vertical 1080x1920
    vert = out / f"{nome}_vertical_1080x1920.mp4"
    run(["ffmpeg", "-y", "-i", str(src), *extra,
         "-filter_complex",
         "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1[v]",
         "-map", "[v]", *amap_for(1), *ENC, str(vert)])

    # Quadrado 1080x1080: recorte do vertical
    y = max(0.0, min(1.0, a.recorte_y))
    quad = out / f"{nome}_quadrado_1080x1080.mp4"
    run(["ffmpeg", "-y", "-i", str(src), *extra,
         "-filter_complex",
         "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
         f"crop=1080:1080:0:(ih-1080)*{y:.3f},setsar=1[v]",
         "-map", "[v]", *amap_for(1), *ENC, str(quad)])

    # Horizontal 1920x1080: faixa | vídeo | faixa
    hor = out / f"{nome}_horizontal_1920x1080.mp4"
    faixa = (f"scale={W_FAIXA}:{H}:force_original_aspect_ratio=increase,"
             f"crop={W_FAIXA}:{H},setsar=1")
    fc = (f"[0:v]scale={W_CENTRO}:{H}:force_original_aspect_ratio=increase,"
          f"crop={W_CENTRO}:{H},setsar=1[c];"
          f"[{1 + n_extra}:v]{faixa}[l];[{2 + n_extra}:v]{faixa}[r];"
          "[l][c][r]hstack=inputs=3[v]")
    run(["ffmpeg", "-y", "-i", str(src), *extra,
         "-loop", "1", "-i", a.esq, "-loop", "1", "-i", a.dir,
         "-filter_complex", fc, "-map", "[v]", *amap_for(1),
         "-t", f"{dur:.3f}", *ENC, str(hor)])

    for f in (vert, hor, quad):
        i = probe(f)
        v = next(s for s in i["streams"] if s["codec_type"] == "video")
        print(f"{f.name}: {v['width']}x{v['height']} {float(i['format']['duration']):.1f}s "
              f"audio={'sim' if tem_audio(i) else 'NAO'}")


if __name__ == "__main__":
    main()
