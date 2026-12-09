# Botanika · Protocolo ciclo fisiológico · Peças de edição

Peças prontas para editar os 4 vídeos do Dr. William (gravação 16/12, funil 28/12).
Formatos: `916` = 9:16 (Reels/Stories), `45` = 4:5 (feed), `169` = 16:9 (YouTube).

| Pasta | O que é | Como usar |
| --- | --- | --- |
| `pecas/lower-third/` | Nome e CRM do Dr. William | `.mov` com alfa (entra e sai sozinho, 4 s) por cima do bloco "Quem fala"; `.png` para editor que prefere estático |
| `pecas/kits/` | Cards dos kits 30/60/90 com 10/15/18% (30 dias com frete grátis) | PNG transparente sobre o V3, quando ele aponta cada kit; esconder a legenda enquanto o card estiver na tela |
| `pecas/end-card/` | Tela final com produto, logo e CTA | `.mp4` de 2,5 s no fim de cada anúncio; `.png` para estender |
| `pecas/legenda/` | Estilo da legenda (Inter ExtraBold, branco com contorno verde, destaque dourado) | `.ass` para o editor/ffmpeg; `previa_legenda_*.png` mostra posição e tamanho |

## Provisório até chegar o material da marca

- **Logo e potes:** os potes são ilustração e o logo é texto. Coloque `logo.png`, `hair.png` e `trimg.png`
  (PNG com fundo transparente) em `entregas-botanika/marca/` e rode
  `python3 edicao-de-video/scripts/botanika_pecas.py`: todas as peças saem de novo com os arquivos reais.
- **Cores:** verde, creme e dourado provisórios. Troque no topo do script pelas cores do manual.
- **CRM:** "CRM 00000-UF" no lower third. Troque a variável `CARGO` no script.
- **Aviso:** "Suplemento alimentar. Não é medicamento." no end card. Confirmar texto com o regulatório.
