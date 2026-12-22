# Como os vídeos da VermeFree são editados (método de dezembro/2026)

Documento escrito em 22/12 a pedido do Pedro. Descreve o método, as ferramentas e os scripts usados nos vídeos de anúncio da VermeFree:
- **UGC da Ludi** (11/12), com gancho A e B no Kids;
- **cortes do Dr. William** para a aula de terça (AD037–AD039 e AD045–AD047).

Vale só para a VermeFree. Para o fluxo automático de ponta a ponta, use a skill `/editar-videos-drive` (`.claude/skills/editar-videos-drive/SKILL.md`). Este arquivo explica o padrão visual e o passo a passo por trás dela.

---

## 1. Ferramentas

| Para quê | Ferramenta | Observação |
|---|---|---|
| Baixar brutos do Drive | conector Google Drive (`search_files`) + `.claude/skills/editar-videos-drive/scripts/baixar-drive.sh` | O conector não baixa arquivo acima de 10 MB. O script baixa por `drive.usercontent.google.com` (pasta compartilhada como "qualquer pessoa com o link"). |
| Transcrever com tempo por palavra | `faster-whisper` (modelo `small`, CPU, int8) | Sem internet para o Hugging Face, aponte o modelo para o snapshot local e use `HF_HUB_OFFLINE=1` (ver `dr-william-cartela/tw.py`). |
| Cortar, juntar, zoom, áudio | `ffmpeg` / `ffprobe` | Pausas com `silencedetect`, corte com `trim/atrim`, junção com `concat`, transição com `xfade`, volume com `loudnorm -14 LUFS`. |
| Textos animados (legenda, chips, cards, CTA) | Playwright + Chromium (`require('playwright')`) | Uma página HTML transparente, com `window.render(t)`. Um screenshot PNG por quadro (30 fps), depois `overlay` no ffmpeg. Animação calculada por quadro (mola/ease), nunca animação CSS. |
| Imagens de apoio e fundos | Higgsfield (`gpt_image_2_6`) | Sempre sem produto na cena, para não inventar rótulo. O produto real (PNG do site) entra por cima. |
| Peças estáticas e cartelas | HTML + Playwright (screenshot) | Ex.: `dezembro-vermefree/criativos/*/gerar*.cjs`. |
| Comprimir para o Drive | `ffmpeg` 2 passadas, 720p, ~1 Mbps | O conector do Drive aceita até ~7 MB. Acima disso, use 720p ou o `DRIVE_UPLOAD_TOKEN` (skill `subir-no-drive`). |

---

## 2. Identidade visual

**Cores**

| Cor | Hex | Uso |
|---|---|---|
| Verde escuro | `#153c2c` / `#173e2d` | Fundos, caixas de texto |
| Verde médio | `#3e8e2e` / `#5ebc43` | Botões, destaques |
| Verde-limão | `#c0de96` (claro) / `#c6f24e` (forte) | Palavra em destaque, CTA |
| Creme | `#f3efe2` | Fundos claros |
| Vermelho | `#e0342b` / `#d7262f` | Só para "erro", riscado, alerta |

**Fontes e textos**
- **Títulos:** Caprasimo (`perpetuo-s1/fontes/caprasimo.woff2`) ou Inter Display Black.
- **Corpo:** Inter.
- **Legenda:** Inter 900, branca com contorno verde-escuro grosso (`-webkit-text-stroke` + sombra dura). A palavra falada acende em verde-limão.
- **Logo:** `fotos/logo.png`, branco sobre fundo escuro (`filter: brightness(0) invert(1)`) ou numa pílula branca.

---

## 3. Padrão A · UGC de creator (gancho + corpo)

Script: `ferramentas/dezembro/ugc-creator/` (`trs.py` → `prep.py` → `render.js plano-A.json`). Exemplo do plano: `ugc-creator/plano-A.json`.

1. **Brutos:** 1 ou mais ganchos curtos e 1 corpo longo, gravados em pé, na vertical.
2. **Transcrição** de cada bruto com tempo por palavra (`trs.py`). Corrija as palavras mal ouvidas num dicionário `FIX` (ex.: "vermi"+"free" → "VermeFree").
3. **Cortes nas pausas** (`prep.py`):
   - `silencedetect` a −33 dB, mínimo 0,12 s; só corta silêncio de 0,2 s ou mais;
   - deixa 0,06 s de folga antes e depois da fala;
   - fade de 15–20 ms no áudio em cada corte, para não estalar.
4. **Uma versão por gancho:** gancho + corpo cortado. O plano JSON guarda os segmentos (`segs`) e as palavras já no tempo final (`words`).
5. **Base de vídeo** (`render.js`, parte 1):
   - 1080×1920, 30 fps;
   - zoom alternado de 9% a cada corte (um plano normal, o seguinte mais fechado), para esconder o pulo;
   - espelhado quando o enquadramento pede.
6. **Camada de texto quadro a quadro** (`render.js`, parte 2):
   - **Gancho escrito** no topo nos primeiros segundos, com a dor em verde-limão (ex.: "Seu filho **range os dentes** enquanto dorme?").
   - **Legenda** de até 3 palavras por vez, quebrando na pontuação ou em pausa maior que 0,45 s, com efeito de mola. A palavra falada fica verde-limão.
   - **Chips de sinais:** etiquetas brancas que entram uma a uma quando a creator fala cada sinal. A última fica verde.
   - **Riscado:** ex.: "É só fase" em vermelho, riscado quando ela diz "mas…".
   - **Card do produto:** foto real do produto num cartão claro, com etiquetas ("Líquido, à base de plantas", "2 a 9 anos").
   - **CTA final:** cartão branco com o logo, a frase, o cupom da creator em destaque tracejado e o botão "Toque no botão abaixo".
   - O logo fica num canto e some quando há card no topo.
7. **Composição:** overlay dos PNG sobre a base, H.264 CRF 21, AAC 192k, `loudnorm` −14 LUFS, `+faststart`.
8. **Conferência:**
   - folha de contato (1 quadro por segundo);
   - duração igual à do plano;
   - áudio presente;
   - nenhuma palavra cortada.

---

## 4. Padrão B · corte do Dr. William + cartela

Script: `ferramentas/dezembro/dr-william-cartela/mk.sh`. A cartela é `card.html`; para gerar o PNG ou vídeo dela, use `r.cjs`.

1. Os brutos já vêm editados, com legenda animada. Não se mexe na imagem, só no tempo.
2. **Transcrição com tempo por palavra** (`tw.py <video> <ini> <fim>`) em volta dos pontos de corte.
3. **Gancho + corpo de vídeos diferentes:** corta o gancho no começo do "E o que ninguém te contou…" e começa o corpo do outro vídeo nesse mesmo ponto. A frase emenda sem pulo.
4. **Final:**
   - o corpo termina na frase anterior a "Eu sou o Dr. William" e a qualquer CTA que prometa brinde ou suplemento;
   - 0,2 s de fade no áudio;
   - transição `xfade` de 0,5 s para a cartela de 4,5 s ("Aula gratuita e ao vivo · Próxima terça-feira · 20h30", com a foto e o botão).
5. **Para o Drive:** 720p em 2 passadas (~6 MB). O 1080p fica guardado.

---

## 5. Regras de conteúdo (VermeFree)

- **Copy:** só da ficha da oferta, do site ou de falas aprovadas. Nada de promessa de cura, tratamento ou resultado garantido.
- **Sinais:** sempre com "pode/podem". No rodapé: "podem ter várias causas, procure um profissional de saúde". Para criança, "pediatra".
- **Preço:** nenhum anúncio tem preço (regra de 04/12).
- **Kit Família:** nunca aparece em promoção. É 15% fixo.
- **Cupom:** cupom de creator só o dela, em 2%.
- **Nomes dos arquivos:** seguem a planilha do painel. Ex.: `AD045_01_DrWilliam_AULA_VID_TOPO_ROTINA_N.mp4`.
- **Aprovação:** nada sobe no Drive nem vai para o Alliance sem o ok do Pedro no chat.

---

## 6. Passo a passo resumido para um chat novo (VermeFree)

1. Confira a rede e as ferramentas (seção 1 da skill `editar-videos-drive`).
2. Liste a pasta do Drive e baixe os brutos.
3. Transcreva e monte a folha de contato.
4. Escolha o padrão (A ou B) e escreva o plano: cortes, textos e cenas.
5. Renderize 1 vídeo, confira e só depois faça o resto.
6. Mande ao Pedro no chat. Com o ok, comprima, suba no Drive e registre.
