# Captação do webinário semanal: ads de terça (pedido do Otávio, 18/12)

Pedido (áudio do Otávio):
- trocar os ads que falam "quinta" para "terça", sem data específica, porque a captação roda sempre;
- criar outros parecidos com eles, para teste.

Planilha: "Painel [Criativos] — Webinário Semanal" (1PRfJJTp0QE7Wjc7gPl_jjAjbiu2gIKe43CCVsYswXCU), aba Gerador. Próximo número livre: AD037. Produto AULA, nomenclatura na aba Regras.

## O que já existe
- **Estáticos AD011–AD020:**
  - versão _01 já diz "Próxima terça-feira · 20h30" (sem data). Conferido no AD011_01 e no AD012_01;
  - versão _02 diz "quinta" (2ª live). Pronto para usar: não precisa editar.
- **Vídeos AD021–AD036** (VF-DRWILLIAM g1–g4 × c1–c4 × cta1/2):
  - não citam dia;
  - o CTA1 promete "chance de suplemento grátis" (não está na ficha). Ponto para o Otávio ou o Vitor confirmar.
- **3 cortes da 2ª live** (VF-LIVE2-DRWILLIAM ORDEM 45s, EXAME 42s, SINAIS 49s, Drive 1AaLpli86hLf5mk0GZxplZqJdoKgP3GDK): a cartela final diz "Quinta, 17/12 · 20h30". **São estes que precisam virar terça.** Ainda não estão na planilha.
- Página de captura aula.vermefree.com.br já diz "Próxima terça-feira às 20h30".
- Brutos do Dr. William: 8 dos 32 vídeos em scratchpad/live2/vid (o resto no Drive). Cartela em scratchpad/live2/card.

## Plano
1. **3 cortes da live → terça (1ª entrega para aprovação).** Mesma montagem, com a cartela "Aula gratuita e ao vivo · Próxima terça-feira · 20h30". Viram AD037 (ORDEM · METODO), AD038 (EXAME · SEM-EXPLICACAO) e AD039 (SINAIS · SINAIS), todos _01 N.
2. **Novos vídeos parecidos (3 a 5):** só falas do Dr. William, ganchos e corpos ainda não usados nos cortes, a mesma cartela de terça e sem "suplemento grátis". Exemplos:
   - G3 (avós de 6 em 6 meses) + C4 (2 fases);
   - G4 (200 mil ovos) + C3 (exame de 1 amostra);
   - G1 (tudo normal) + C2 (vermífugo de farmácia).
3. **Novos estáticos parecidos (5):** mesmo visual dos AD011–AD020 e copy só das falas do Dr. William / estáticos aprovados. Ângulos ainda não usados na captação:
   - ROTINA (de 6 em 6 meses);
   - COMPARACAO (vermífugo de farmácia age em poucos tipos);
   - CURIOSIDADE (200 mil ovos por dia);
   - SEM-EXPLICACAO (exame de 1 amostra);
   - PRATICIDADE.
   Formatos: 4:5 e 9:16.
4. **Entrega:**
   - Drive, subpasta nova "Terça · captação perpétua" em [13] Webinário Semanal;
   - linhas no Gerador (com ok);
   - mensagem pronta para o Otávio.

## A confirmar
- O horário continua 20h30? Texto "Próxima terça-feira · 20h30" (igual aos estáticos e à página)?
- Quantos novos ele quer (sugestão: 3 vídeos + 5 estáticos)?
- O CTA1 "chance de suplemento grátis" dos AD021–AD036 vale?

## 1ª entrega (18/12): 3 vídeos com terça, aguardando aprovação do Pedro
- Mesma montagem dos cortes da 2ª live: corpo do Dr. William + cartela de 4,5 s, agora "Próxima terça-feira · 20h30". Template em scratchpad/live2/terca/card.html.
- Os corpos não citam dia (conferido nos frames e na transcrição).
- Arquivos (1080p, scratchpad/live2/terca):
  - AD037_01_DrWilliam_AULA_VID_TOPO_METODO_N (ORDEM, 44,9 s);
  - AD038_01_DrWilliam_AULA_VID_TOPO_SEM-EXPLICACAO_N (EXAME, 41,9 s);
  - AD039_01_DrWilliam_AULA_VID_TOPO_SINAIS_N (SINAIS, 49,2 s).
- Falta, depois do ok: subir no Drive (720p pelo limite de 7 MB do conector, ou 1080p com o DRIVE_UPLOAD_TOKEN), registrar no Gerador e avisar o Otávio.
- v2 (18/12, pedido do Pedro): o "Eu sou o Dr. William Araújo" cortado seco para a cartela ficava ruim.
  - Os vídeos agora terminam na frase anterior, cortados em 39,55 s / 27,50 s (b2) / 43,30 s, com 0,2 s de fade no áudio.
  - Entram na cartela com transição de 0,5 s.
  - Durações: 43,6 s / 40,4 s / 47,3 s.

## 5 estáticos novos (21/12): AD040–AD044
v1 (`gerar5-estaticos.cjs`) recusada pelo Pedro ("não gostei de nada"). Ele escolheu o caminho "imagem forte".
**v2 (`gerar5-v2.cjs`), aguardando aprovação. Pedro gostou e pediu o Dr. William: entrou um selo com a foto, o nome e o CRM em todas.** cena 3D/foto do Higgsfield em `ia/` (fora do git), título grande em caixa alta e pouco texto.
- AD040 ROTINA: cachorro no veterinário. "Ele toma em dia. E você?"
- AD041 COMPARACAO: 1 comprimido diante de centenas de parasitas.
- AD042 CURIOSIDADE: lombriga com ovos. "200 mil ovos por dia."
- AD043 SEM-EXPLICACAO: exame NEGATIVO com lupa.
- AD044 SINAIS: parasitas ladrões. "Ele te rouba aos poucos."

Textos da v1 (referência):
- `gerar5-estaticos.cjs` gera os 4:5 em `final/` e os 9:16 em `final/9x16/`. Prova em `prova5.jpg`.
- Mesmo visual dos AD011–AD020. A copy vem só das falas do Dr. William, sem "suplemento grátis".
  - AD040 ROTINA: "Quando foi a última vez que você tomou?" (avós de 6 em 6 meses, cachorro, você)
  - AD041 COMPARACAO: "O comprimido de farmácia foi feito para outra coisa." (até 17 tipos × centenas)
  - AD042 CURIOSIDADE: "200.000 ovos por dia."
  - AD043 SEM-EXPLICACAO: "Negativo não quer dizer que não tem." (exame de 1 amostra)
  - AD044 SINAIS: "Ele te rouba aos poucos…" (com a foto do Dr. William)
- Próximo NUMEROAD livre depois destes: AD045.
- **Drive (21/12, ok do Pedro):** pasta "AD040–AD044 · Estáticos aula terça (21-12)" (1gbdUJbEGNu8tZOf_sZ5PoZj7Y06MRNS-), dentro de [1] Criativos do [13] Webinário Semanal.
  - 4:5 na raiz da pasta, 9:16 na subpasta 9x16.
  - 10 JPG subidos, tamanhos conferidos.
  - Falta: linhas AD040–AD044 no Gerador (pedir ok).

## 3 vídeos novos (21/12): AD045–AD047, aprovados e no Drive (1IxCgjSqNM-8USA8d8MbLOpB2KjEdB4JW, em [1] Criativos; 720p, menos de 7 MB cada, tamanhos conferidos). O 1080p fica no scratchpad, em live2/terca2.
- Cada vídeo junta um gancho e um corpo do Dr. William que nunca rodaram juntos.
- O vídeo termina antes de "Eu sou o Dr. William" e do CTA1 do suplemento grátis.
- Depois entra a cartela de terça, com fade de 0,5 s. Montagem: scratchpad live2/terca2/mk.sh.

| Nº | Ângulo | Gancho | Corpo | Corte | Duração |
|---|---|---|---|---|---|
| AD045 | ROTINA | g3 avós de 6 em 6 meses (g3-c1, 0–9,20 s) | c4 a ordem: fígado antes (g1-c4, 9,22–39,48 s) | — | 43,5 s |
| AD046 | CURIOSIDADE | g4 200 mil ovos (g4-c1, 0–8,90 s) | c3 exame de 1 amostra (g1-c3, 9,14–36,62 s) | — | 40,4 s |
| AD047 | COMPARACAO | g2 cansaço que o café não resolve (g2-c1, 0–14,55 s) | c2 vermífugo de farmácia (g1-c2, 9,20–36,82 s) | — | 46,2 s |
