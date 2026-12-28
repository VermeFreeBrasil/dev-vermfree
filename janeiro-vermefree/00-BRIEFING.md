# Briefing para o chat de janeiro 2027 · VermeFree

Escrito em 28/12/2026 pelo chat de dezembro do Pedro Lage (marketing, site e CRO da VermeFree).

**Ler nesta ordem, antes de qualquer tarefa:**
1. este arquivo, inteiro;
2. `01-DEZEMBRO-DIA-A-DIA.md`, o que aconteceu em cada dia de dezembro e os resultados.

O chat de dezembro segue até 31/12 e fecha todas as tarefas de dezembro. Este chat assume a partir de 01/01 tudo o que tem entrega em janeiro. O objetivo é o Pedro não precisar explicar de novo nada que já foi feito.

---

## 1. Regras fixas (desde o primeiro minuto)

1. **Responder em português do Brasil**, curto, com tabela quando ajudar. O Pedro escreve rápido e com erro de digitação: entender a intenção, não corrigir.
2. **SÓ VermeFree.** Nunca Revita, nunca Botanika, nem como sugestão.
   - Se o Pedro pedir algo de outra marca, parar, avisar e não fazer.
   - Casos de dezembro: vídeos da Brenda eram Revita (recusado em 14/12); tarefas da Botanika recusadas em 15/12; NUTRIMICHELLE é creator da Botanika.
   - Exceção que ele autorizou em 22/12: entregar um zip com as **ferramentas** de edição para outro chat copiar o método. Só as ferramentas, sem editar nada de outra marca e sem logo ou foto da VermeFree.
3. **Nada é executado sem o ok do Pedro no chat:** Shopify (tema, desconto, pedido), Alliance (status, comentário, entrega), Drive, disparos e planilhas.
   - Preparar, mostrar, testar em prévia e ler pode.
   - Exceção: rotinas que ele aprovou com "ok antecipado" (rodadas de brinde, por exemplo). O texto da rotina diz isso.
4. **Copy só de material aprovado:** ficha da oferta, site, avaliações do Judge.me e peças já aprovadas. Sem promessa de cura. Sinais sempre com "podem ter várias causas, procure um profissional".
5. **Repositório ligado ao Lovable:** nunca force-push, rebase ou amend. Commit e push só na branch da sessão.
6. **Segredos:** token só em variável de ambiente, nunca no repositório ou no chat. **Sem dado pessoal de cliente no repositório** (só número de pedido e contagem).
7. **Alliance:** o MCP está na conta do Vitor, então todo comentário começa com "(Pedro)". Uma tarefa-mãe fecha sozinha quando as filhas fecham.
8. **Escopo:** site e CRO, campanhas do mês e criativos (estáticos e edição de vídeo). Tráfego é do Otávio; CRM e disparos são da Sarah.

---

## 2. Regras de negócio que valem em janeiro (decididas em dezembro)

| Regra | Desde | Detalhe |
|---|---|---|
| **Kit Família nunca entra em promoção** | 12/12, reforçada 14/12 e 21/12 | Sempre 15% fixo: R$ 1.150, preço de comparação R$ 1.353. Desconto de campanha é **classe produto**, só em Adulto, Kids 2–4, Kids 5–9 e Óleo. O tema da campanha também não pode mostrar % no kit. **Exceção única:** NOVASAUDE15DEZ (28–29/12), por decisão do Pedro |
| **Influenciadora sempre 2% fixo** | 09/12 (opção C), confirmada 21/12 | Não volta para 5% depois das campanhas, mesmo que a tarefa do Alliance diga 5%. É 1 cupom de influenciadora por pedido: soma com desconto de produto (kit, campanha) e frete, mas não com outro desconto de pedido. Conferir creator nova (em 23/12 a JUTIELY estava em 5% somando) |
| **Nenhum anúncio com preço** | 04/12 | Nem em campanha. Pode: % OFF, frete grátis, brinde, limiares ("acima de R$ 299") |
| **3x sem juros** | 03/12 | Em todo o site, centavo unificado |
| **Campanha sazonal sem vídeo** | 02/12 (Vitor) | Dia D, semana temática e relâmpago só com estáticos |
| **Descontos de kit pausam nas campanhas** | 10/12 | 5% em 2 kits e 10% em 3 ou mais (ids na seção 6.1) pausam na entrada e voltam no dia seguinte ao fim |
| **Cupons do perpétuo pausam nas campanhas** | 01/12 | Presente15, Quiz 2 e 3 kits, ALUNO12 e Upsell Óleo. Quiz 1 kit não precisa (não soma) |
| **A/B nunca roda em campanha nem no recesso** | Alliance | Pausa e volta no intervalo seguinte |

---

## 3. Como o Pedro trabalha

- **Uma tarefa por vez.** Ele pergunta "qual a próxima tarefa?" o tempo todo. Responder com o que vence, de quem depende e uma sugestão de ordem. Terminar com uma pergunta de sim ou não.
- **Mostrar antes de executar:** prova em imagem, tabela de antes e depois, e só então "posso aplicar?".
- **"Aprovado subir Drive", depois "Marcar no Alliance", depois "Próxima tarefa".** É o ciclo de toda entrega. Depois de subir, ele quase sempre pede **a mensagem pronta para o Otávio** com o link da pasta.
- **Estáticos:** ele recusa o que é "fraco, tudo igual, convencional".
  - Cada lote precisa de **formatos diferentes** entre si e dos lotes anteriores (DTC: comparativo, antes e depois, notas do celular, WhatsApp, post estilo X, avaliação, linha do tempo, busca, iceberg, quiz, mito × verdade, calendário, notificação de app, mural de avaliações, seletor de produto).
  - Imagem forte, pouco texto.
  - Em peça do webinário, o selo do Dr. William (foto, nome e CRM).
- **Vídeos:** editar 1, mandar no chat, esperar o ok e só depois o resto. Cortes caprichados. Nunca deixar o vídeo cortar seco para uma foto do Dr. William: ele achou "muito ruim".
- **Ele some à noite e nos fins de semana.** Rotinas e conferências rodam sozinhas. Quando algo depende dele, mandar push e seguir perguntando no lembrete do dia seguinte.

---

## 4. Rotina diária (montar no dia 1)

Criar um scheduled task às **08h37 de Brasília** (cron `CRON_TZ=America/Sao_Paulo 37 8 * 1 *`), presa a esta sessão, com ok do Pedro. Copiar o texto da rotina de dezembro (trig_01H3s6rvd2SW1uin8LDNXapJ) trocando dezembro por janeiro e as pastas. O texto faz:
1. **Fechar o dia anterior:** `git pull`, depois o diário, a fila, o status, o para-marcar e as decisões, depois commit e push.
2. **Conferir o Alliance:** `buscar_tarefas` com responsável Pedro Lage e marca VermeFree, para ver o que entrou, mudou ou foi arquivado.
3. **Abrir o dia** com (a) a (h):
   - (a) ontem em 3 linhas;
   - (b) o que vence hoje e nos próximos 2 dias, com horário;
   - (c) o que esperar de quem;
   - (d) atrasados;
   - (e) o que dá para marcar no Alliance;
   - (f) a ordem do dia;
   - (g) as reuniões;
   - (h) perguntas que vencem hoje.
   - Terminar pedindo o ok para a primeira tarefa.
4. **Virada de campanha:** confirmar a conferência das 00h05 com o texto da ficha atual.

**Desligar a rotina de dezembro** (trig_01H3s6rvd2SW1uin8LDNXapJ, `enabled=false`) quando janeiro começar, sem apagar.

**Pastas de janeiro:** copiar a estrutura de `dezembro-vermefree/`:
- `00-LEIA-PRIMEIRO.md`, contexto do mês;
- `02-calendario.md`;
- `03-status.md`;
- `04-decisoes-e-pendencias.md`;
- `05-fila-de-execucao.md`, a fila oficial;
- `para-marcar-no-alliance.md`;
- `diario/`, `shopify/<assunto>/LEIA.md` e `criativos/<campanha>/`.

---

## 5. Montar o mês (primeiro dia)

1. `listar_campanhas` e `obter_ficha_oferta` de cada campanha de janeiro. **A ficha é a fonte oficial** de %, frete, brinde e datas; a descrição da tarefa pode estar velha.
2. `buscar_tarefas` (Pedro Lage, VermeFree, janeiro inteiro) e `listar_agenda`. Já existem tarefas de janeiro a março de 2027:
   - OTIMIZAÇÕES · SITE E SHOPIFY: stories nas páginas de produto, faixa VIP, página enxuta, fotos dos ingredientes, cupom em destaque, botão "comprar com consultora";
   - nota fiscal u3fwm (06/01).
3. Para cada campanha, listar o que é **Shopify** (tema, desconto, frete, brinde), o que é **criativo** e o que é de **outras pessoas**.
4. **Na véspera de cada virada**, agendar:
   - conferência das 00h05 (só leitura);
   - rodadas do brinde;
   - pausa e volta de kits e cupons.

---

## 6. Receitas que funcionaram (copiar, não reinventar)

### 6.1 Ids fixos da loja

| O quê | Id |
|---|---|
| **Tema do perpétuo no ar: PADRÃO (08/12)** | OnlineStoreTheme/169970335963 |
| ★ PADRÃO antigo (**não usar**, carrinho quebrado) | 169143533787 |
| Temas de dezembro (modelo para clonar) | 5b Dia D 170065199323 · 6b Lua Nova 170197745883 · 8 Natal 170254237915 · 9 Lua Nova clean (A/B) 170342809819 |
| Kits 10% (3 ou mais) / 5% (2) | DiscountAutomaticNode/1656398315739 / 1704147189979 |
| Presente15 · Quiz 3 kits · Quiz 2 kits · ALUNO12 · Upsell Óleo | DiscountCodeNode/1657264210139 · 1711014674651 · 1711014641883 · 1708558516443 · 1701896814811 |
| Frete grátis acima de R$ 399 (perpétuo) | DiscountAutomaticNode/1706030661851 |
| DIRECT5 · NOVASAUDE15DEZ | 1730634973403 · 1730717745371 |
| Variante do Adulto (link de carrinho) | `vermefree.com.br/cart/48772143415515:1` |
| Handles | `protocolo-desparasitacao-adulto-vermefree`, `antiparasitario-infantil-natural-vermefree-kids-2-a-4-anos`, `...-kids-5-a-9-anos`, `kit-familia-vermefree-2-adultos-2-criancas`, `oleo-de-alho-desodorizado-500mg` |

### 6.2 Campanha na Shopify (o roteiro que deu certo)
1. **Tema:** duplicar o PADRÃO (08/12) e aplicar o visual da campanha, com o nome "N · Campanha (sobre PADRÃO 08/12) · publicar DD/MM 00h".
   - **Nunca montar sobre tema antigo:** em 10/12 e 14/12 foi preciso refazer.
   - Vitrine "Mais Vendidos" no lugar do montador.
   - Kit Família sem %.
   - Kids legível no fundo escuro.
2. **Descontos:** campanha em **classe produto**, só nos 4 produtos, com `startsAt` e `endsAt` em UTC (00h de Brasília = 03:00Z; 23h59 = 02:59:59Z do dia seguinte). Frete à parte. Ler com `discountNode(id:"gid://shopify/DiscountNode/<id>")` (o `codeDiscountNode` foi descontinuado).
3. **Pausar** kits e cupons do perpétuo com `endsAt` = início da campanha. **Agendar a volta** com `endsAt: null` num scheduled task para o dia seguinte ao fim, às 00h01.
4. **Publicar o tema:** o Pedro agenda no app **Supreme Theme Scheduler**.
   - ⚠️ O Supreme **falhou em 15/12 (Lua Nova) e em 24/12 (Natal)**. Na virada, conferir em até 5 minutos e, se o tema não entrou, mandar push pedindo o ok.
   - O Claude publica com `theme_publish` (userConfirmed) só com o ok no chat, como em 24/12.
5. **Conferências agendadas** (só leitura):
   - 00h05 da virada: tema MAIN, descontos ACTIVE/EXPIRED, kits e cupons pausados, influenciadora 2%;
   - 09h do 1º dia: páginas com 200 e checkout com o preço certo.
6. **Brinde nos N primeiros pedidos:** método em `dezembro-vermefree/shopify/dia-d-1212/brinde-oleo.md`.
   - Rodadas agendadas com ok antecipado;
   - pedidos pagos na janela, por ordem de criação;
   - `tagsAdd` com a tag da campanha e `orderUpdate` com a nota "🎁 BRINDE ...";
   - conferência final no dia seguinte.
   - A busca por tag demora a indexar: conferir lendo o pedido pelo id.
7. **Pós-campanha:** pedidos, faturamento, ticket, % da meta e aprendizados num `pos-campanha/<campanha>.md`. Exemplo: `dezembro-vermefree/pos-campanha/lua-nova-1512.md`.

### 6.3 Tema (arquivos)
- `theme_bash` + `theme_commit`, só em tema **não publicado**. O MAIN é bloqueado: duplicar, editar e publicar.
- O `theme_bash` tem limite de ~60–75 s entre chamadas.
- O sandbox pode ficar com arquivo velho: se a publicação recusar com "changed_on_shopify", sincronizar antes. Nunca forçar.
- O `settings_data.json` muda quando alguém mexe no painel: puxar a versão do painel antes de publicar.
- Ler arquivos sem gastar o `theme_bash`: `theme(id){ files(filenames:[...]){ nodes{ filename body{...} } } }` pelo `graphql_query`.
- Prévia: `?preview_theme_id=<id>` no Playwright. No curl, guardar o cookie com `-c/-b`, senão volta o tema no ar.
- **Outros chats mexem no tema no ar** (11/12: carrinho lateral quebrou o checkout). Se a Poly avisar "compra travada", olhar primeiro o `layout/theme.liquid`.

### 6.4 Estáticos
- Gerador **Node + Playwright, HTML virando PNG** (1080×1350, e 1080×1920 quando pedir story).
  - Modelos aprovados: `dezembro-vermefree/criativos/perpetuo-s4/gerar15-v2.cjs` (15 formatos DTC) e `perpetuo-s5/gerar15.cjs` (virada do ano), além de `webinario-terca/gerar5-v2.cjs` (imagem forte + selo do Dr. William).
  - Rodar com `NODE_PATH=$(npm root -g) node gerarN.cjs [01,02]`.
- **Cenas e fundos:** Higgsfield `generate_image_batch` com `gpt_image_2_6`. Sempre **sem produto na cena** (o produto real, em PNG, entra por cima, para não inventar rótulo).
  - Baixar de d8j0ntlcm91z4.cloudfront.net, que está liberado.
  - Guardar em `ia/`, que fica fora do git.
- **Fotos de produto:** `perpetuo-s4/fotos/` (`vf-pv2-*.png` e `logo.png`). **Fonte:** Caprasimo em `perpetuo-s1/fontes/caprasimo.woff2`, mais Inter.
- **Cores:** verde #153c2c, verde #3e8e2e/#5ebc43, lima #c0de96/#c6f24e, creme #f3efe2, vermelho #e0342b (só para erro ou riscado).
- **Conferir antes de mandar:**
  - montar a prova (`prova15.jpg`, grade 5×3) e olhar;
  - conferir nomes de ingredientes no site (a página do Adulto lista Nogueira Negra, Cravo, Erva-Santa-Maria, Absinto, Berberis, Orégano, Ornitina e Silimarina/Cardo-mariano);
  - "A partir de 10 anos" está no site.
- Copy aprovada para reusar:
  - 30 dias em 2 fases;
  - 15 dias de Silimarina antes;
  - 7 plantas + 1 aminoácido;
  - +100 tipos de vermes e parasitas;
  - o app avisa cada dose;
  - desparasitar de 1 a 4 vezes por ano;
  - sinais: barriga inchada, gases, cansaço, vontade de doce, coceira à noite, ranger de dentes.

### 6.5 Vídeos
- Método completo em `edicao-de-video/METODO-VERMEFREE.md`, com scripts em `edicao-de-video/ferramentas/dezembro/`:
  - **UGC de creator:** cortes nas pausas, zoom alternado, legenda palavra por palavra, chips, card do produto, CTA com cupom;
  - **corte do Dr. William com cartela.**
- Transcrição com faster-whisper (modelo small, palavra por palavra). Overlay feito no Playwright quadro a quadro e montado no ffmpeg. Áudio em −14 LUFS.
- Brutos maiores que 10 MB: o conector não baixa. Usar `.claude/skills/editar-videos-drive/scripts/baixar-drive.sh`, com a pasta compartilhada por link. **Um download por vez.**

### 6.6 Drive
- **O `DRIVE_UPLOAD_TOKEN` não esteve no ambiente em dezembro.** Subir pelo conector do Drive:
  - `create_file` com `base64Content` = `sha256:<hex>:<caminho absoluto>`;
  - `disableConversionToGoogleType: true`;
  - limite de ~7 MB por arquivo. Vídeo vai em 720p, 2 passadas, ~1050 kbps.
- Pastas: `create_file` com `contentMimeType: application/vnd.google-apps.folder`.
- **Criar a pasta nova ao lado da anterior** (mesmo `parentId`). O conector só apaga o que ele mesmo criou.
- Pastas-mãe de dezembro:
  - perpétuo: 1b6KunncqsCJ0_904eYOMhDqidduTtyaW (s4 = 1fI2NrN5…, s5 = 1lhS0UXd7Epwsp5SHPjBGlHDlrVunGuxQ);
  - webinário: [13] Webinário Semanal › [1] Criativos.

### 6.7 Planilha do painel do webinário
- "Painel [Criativos] — Webinário Semanal" (1PRfJJTp0QE7Wjc7gPl_jjAjbiu2gIKe43CCVsYswXCU), aba **Gerador**. A nomenclatura está na aba Regras.
- Nome: `AD0NN_01_[DrWilliam_]AULA_IMG|VID_TOPO_<ANGULO>_N`.
- ⚠️ **Linhas AD040–AD047 prontas e não gravadas** (o Pedro pediu para esperar, 22/12). O próximo número livre é AD048.

### 6.8 Alliance
- `buscar_tarefas`, `obter_tarefa`, `comentar_tarefa`, `atualizar_tarefa` (status "feito") e `registrar_entrega` (concluir_tarefa true) para entrega de criativo ao Otávio.
- **O upstream cai muito** ("upstream closed the stream"). Conferir com `buscar_tarefas` ou `obter_tarefa` antes de repetir, para não duplicar comentário.
- Rotina "Criar os 15 estáticos do perpétuo" toda sexta 18h (rec-1797342763590-30004380). A ocorrência de 01/01 vai receber a **semana 5, já pronta** no Drive 1lhS0UXd7Epwsp5SHPjBGlHDlrVunGuxQ: registrar a entrega quando ela abrir.

### 6.9 Permissões da sessão
- O classificador de permissão **pode bloquear uma escrita mesmo com ok antigo** (26/12: religar kits às 00h01).
- Quando bloquear, avisar o Pedro e deixar a chamada como última do turno, para ele liberar.
- Ok dado num dia não vale para outro: pedir de novo quando for ação nova.

---

## 7. Lições de dezembro (não repetir)

1. **O Supreme falha na virada.** Na véspera, perguntar ao Pedro se agendou; na virada, conferir às 00h05.
2. **Kit Família em promoção** custou 1 pedido no Dia D. Desconto de campanha sempre em classe produto, só nos 4 produtos.
3. **Cupom soma onde não devia:**
   - kit + campanha (08/12);
   - 5 cupons de influenciadora no mesmo pedido (16/12, #5296);
   - creator nova a 5% (23/12).
   - Na véspera de toda campanha, listar `discountNodes(status:active)` e conferir % e `combinesWith`.
4. **Cupom de live cruzando com campanha automática** (LIVEDRW × Lua Nova): o automático aplica e o código não fica no pedido, então o brinde por código não conta ninguém. **Marcar a origem no carrinho** (`origem=...` na página da oferta) e contar por ela.
5. **Agendamento de outro chat em dobro** (09/12: brinde da live com outra tag). Antes de agendar, listar os scheduled tasks da conta.
6. **Coisas mexidas por outras pessoas sem aviso:**
   - carrinho lateral no tema (11/12);
   - LIVEDRW reprogramado (20/12);
   - VOLTA3 criado (18/12);
   - tarefas arquivadas (14/12).
   - Na conferência da manhã, olhar o que mudou.
7. **Tema de campanha sobre tema velho:** sempre sobre o MAIN atual.
8. **Arquivo maior que 7 MB** não sobe pelo conector: comprimir antes de prometer.
9. **Container novo apaga a pasta temporária** (27/12). O que precisa durar vai para o repositório ou para o Drive. Os ids dos brutos ficam no diário.
10. **Resultado de A/B:** com ~27 pedidos por grupo não dá para concluir. Ticket maior em poucos pedidos não é vitória. Repetir em intervalo maior.

---

## 8. Quem é quem

| Pessoa | Papel | O que pede ou entrega |
|---|---|---|
| Vitor Gutierrez | Coordena, aprova fichas e regras | Ficha da oferta, planejamento do mês (apresentado em 30/12 10h10) |
| Gabriel Ferreira | Sócio · oferta, preço, estoque | Estoque físico do óleo (pendente desde 16/12); pediu Kit Família fora das promoções |
| Otávio Saldanha | Tráfego | Recebe todos os criativos com a mensagem pronta. Aprova estáticos. Tem rotinas próprias de recesso (07h55/19h55) |
| Sarah Brito | CRM, disparos, grupo VIP | Usa DIRECT5 no direct; manual em PDF dos compradores |
| Fátima | Creators e influenciadoras | Creator Club; vídeos das creators; cupons sem creator (DRAFLAVIA e 4 em perfil Botanika) |
| Poly (Polyana) | Atendimento | Avisa "compra travada" e pede cupom pontual; confere a saída dos brindes |
| Ítalo Neves | Instagram e roteiros | Peças do feed |
| Sintonia | Validação técnica | Tabela de dose por idade (pendente) |
| Dr. William Araújo | Médico do webinário | Live às terças 20h30 (aula.vermefree.com.br); CRM-MG 76.962 |

Reuniões: daily VermeFree de seg a sex 09h40 · KPI quinta 10h35 · CRO/Site terça 13h. Conferir com `listar_agenda`.

---

## 9. O que passa de dezembro para janeiro

| Item | Situação em 28/12 | O que fazer em janeiro |
|---|---|---|
| **A/B do bloco "Antes de comprar"** | Bloco no PADRÃO (08/12), `info_ab_mode` off. Contagem por atributo `_vf_ab_info`; prévia com `?vf_info=b` | Sugestão: ligar seg 04/01 (`info_ab_mode = ab` nos templates Adulto, Kids 2–4, Kids 5–9), com ok |
| **Tabela de dose** (8eaa0, 1c8f7, edfde, 09f6d) | Estrutura montada desligada nas 3 páginas; rascunho em `dezembro-vermefree/shopify/tabela-dose/` | Esperando a Sintonia. Depois, ligar como A/B no intervalo de campanha |
| **Teste A/B do tema** (irz5t, toda segunda) | Atrasado desde 14/12 | Retomar no 1º intervalo de janeiro |
| **Gerador AD040–AD047** | Linhas prontas, não gravadas | Gravar quando o Pedro der ok |
| **Perpétuo semana 5** | Pronto no Drive | Registrar a entrega na ocorrência de 01/01 |
| **Cupons das creators** (20d16) | O Creator Club é só leitura | Fátima vincular ou criar os 5 cupons |
| **UGCs fixas** | A Anna Luiza não mandou; Brenda a partir de janeiro (10 vídeos/mês) | Editar quando os brutos chegarem |
| **Estoque do óleo** | Negativo na Shopify (vende sem estoque) | Cobrar o Gabriel antes de qualquer brinde de óleo |
| **VOLTA10** | Criados até 02/02 pela rotina do dia 26 | Rotina segue (trig_0114R7Jtu1wC1JZ9SRErJrkw) |
| **Rotinas de dezembro** | Lembrete diário, conferências do recesso (até 31/12) e o A/B de 27/12 | Desligar o lembrete de dezembro; criar o de janeiro |

O chat de dezembro escreve o último diário em 31/12 e completa os dias 29–31 em `01-DEZEMBRO-DIA-A-DIA.md`.
