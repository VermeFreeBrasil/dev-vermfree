# Plano de execução · dezembro 2026 (Pedro Lage · VermeFree)

Fonte: Alliance OS em 26/11 (3 campanhas, 3 fichas e 46 tarefas do Pedro com prazo em dezembro, mais a tarefa de regras do mês, que vence em 27/11).

## 1. O mês em uma frase

São 3 campanhas curtas, todas no mesmo molde: **criativos, depois Shopify (tema, oferta e frete, brindes), depois a virada, depois a volta ao perpétuo.** Cada frente fica pronta 3 dias antes da execução, que é a regra do Vitor. O ponto mais apertado é **08 a 11/12**: Dia D e Lua Nova se sobrepõem, com 30 vídeos, 15 estáticos e 2 configurações completas de Shopify.

## 2. Regra de prioridade

1. **O que trava alguém com hora marcada:** os criativos (o Otávio programa o tráfego), os brindes (a Poly e a Sarah) e a virada do site.
2. **O que entra no ar sozinho:** desconto agendado, tema no Supreme e Flow de brinde, sempre 3 dias antes.
3. **A volta ao perpétuo** no dia seguinte a cada campanha, até as 12h.
4. **Rotina** (UGCs, estáticos do perpétuo, nota fiscal), só a parte VermeFree.
5. **Growth/SEO:** só se o Pedro confirmar que entra no escopo (P1).

## 3. Marcos

| Marco | Data limite | O que precisa estar pronto |
|---|---|---|
| **M0 · Dezembro abre limpo** | ter 01/12 12h | Regras de novembro fora e regras de dezembro dentro (influenciadora a 5%, roleta, 1ª compra, Nova Saúde) · ★ PADRÃO no ar · 29 cupons de influenciadora de 2% para 5% (na mão, 00h05) |
| **M1 · Sorteio Verme Friday** | qua 02/12 18h | Sorteio feito e ganhador avisado (ver P7) |
| **M2 · Criativos do Dia D** | ter 08/12 18h | 10 vídeos + 5 estáticos ➡️ Otávio |
| **M3 · Dia D montado** | qua 09/12 18h | Tema, desconto de 12% + frete grátis agendados (12/12 03:00Z → 14/12 02:59Z) · Flow do óleo de alho (100 primeiros) · regra de cupons da campanha |
| **M4 · Criativos da Lua Nova** | qui 10/12 18h | 20 vídeos + 10 estáticos ➡️ Otávio |
| **M5 · Lua Nova montada** | sex 11/12 18h | Tema, 10% + frete grátis acima de R$ 299 agendados (15/12 03:00Z → 22/12 02:59Z) · brinde do manual acima de R$ 500 |
| **D · Dia D** | sáb 12 → dom 13/12 | Conferência na virada (00h05), última chance às 20h, fim às 23h59 |
| **M6 · Volta do Dia D** | seg 14/12 12h | Perpétuo, cupons de volta a 5%, conferido |
| **D · Lua Nova** | ter 15 → seg 21/12 | Conferência na virada, última chance seg 21/12 às 20h |
| **M7 · Natal montado** | seg 21/12 12h–18h | 10 vídeos + 5 estáticos (12h) · tema, 12% + frete grátis, Flow do óleo de alho (18h) |
| **M8 · Volta da Lua Nova** | ter 22/12 12h | Perpétuo conferido |
| **D · Natal Relâmpago** | qui 24 → sex 25/12 | Conferência na virada |
| **M9 · Volta do Natal** | sáb 26/12 12h | Perpétuo conferido |
| **M10 · Janeiro programado** | ter 29/12 18h | Regras do mês para janeiro (se não houver planejamento, manter as de dezembro e registrar) |

## 4. Como fazemos cada tipo de tarefa (aprendido em novembro · lido em 30/11)

> Fonte: `novembro-pedro/shopify/*`, diários de 29/10 a 30/11, status e decisões. Antes de propor algo, procurar lá como foi feito. Se não estiver, perguntar ao chat de novembro, não ao Pedro.

### Oferta e frete (Shopify)
- **Descontos automáticos agendados** (`startsAt`/`endsAt` em UTC; 00h de Brasília = 03:00Z; 23h59:59 = 02:59:59Z do dia seguinte). Campanha seguinte começa no segundo em que a anterior termina, sem buraco nem sobreposição.
- **Desconto de site todo = classe ORDER**; soma com o cupom de influenciadora (PRODUCT) e com o frete. Escadas são várias ORDER que não somam: a Shopify aplica a maior.
- **Frete grátis** = desconto automático de frete próprio (sem mínimo ou ≥ R$ 299). O "frete grátis ≥ R$ 399" perpétuo fica ativo: vale o melhor.
- Plano Grow: **só 1 desconto de produto por item** (BXGY engole o cupom de influenciadora).
- Teste: carrinho com 1, 3 e 5 itens às 00h05 da virada; pedidos reais do dia conferidos no admin (o navegador cai no anti-bot se insistir).
- Registro: `shopify/oferta-<campanha>/descontos.md` com id, regra e datas. Marcar "feito" no Alliance com comentário (com ok).

### Cupons das regras do mês
- Antes da campanha: influenciadora a 2% (PRODUCT, soma com tudo); cupons proibidos **pausados** (ganham `endsAt`) e **reativação agendada** (`startsAt` futuro). A % não agenda: troca na mão, com ok, logo após a virada.
- Achar cupom fora da lista (ex.: DRAVANESSALUDWIG, ANNANICACIO, CASA5, NEWSDUPLA, AVALIEI5, FRETEFREE): levar ao Pedro antes da campanha.

### Tema da campanha
- **Duplicar o ★ PADRÃO** (169143533787), que já tem as melhorias de SEO (rodapé, FAQPage, Judge.me, dados estruturados, Kids 5–9). Nunca partir de tema antigo sem esses ajustes.
- Nome: "N · Campanha · início a fim". A campanha **liga e desliga sozinha pela data** (sem trava de início; aparece sempre na prévia, some depois do fim). Telas de site fechado só agem na janela delas.
- Peças: faixa ao vivo com contagem, hero, seletor da home ("Monte o pedido da casa"), PDP com cartões 1/3/5 (preço cheio, total e por unidade), barra de benefícios, prazo de entrega, carrinho com descontos aplicados, FAQ, menu do topo com preço da campanha, parcela **3x sem juros** arredondada para baixo. Avisos automáticos de 20h ("últimas horas") e 23h ("última hora").
- **Texto só da ficha.** Nada de "melhor preço do ano", "maior desconto", "Comece 2027…" se não estiver lá. "Protocolo", não "kit" (nome de produto fica).
- Subida: staged upload → `fileCreate` → `themeFilesUpsert` por URL → conferir `checksumMd5`. Snippet até 50 mil caracteres; JSON grande por URL falha sem aviso. Guardar antes/depois em `shopify/<assunto>/`.
- Prévia: `?preview_theme_id=<id>` (390×844 e desktop; 320 a 1920 px na versão final). Conferir: preços × ficha, carrinho, sem erro de JS, CLS (barra ao vivo já renderizada, sem `hidden`), seletor abrindo em 1 unidade, botão do WhatsApp acima da barra fixa.
- **Pedro aprova → Pedro agenda no Supreme** (Claude não publica MAIN). Na véspera: conferir com ele a lista inteira do Supreme. Na virada: conferir em até 5 min e mandar push.

### Brinde físico (kit, óleo de alho)
- **Shopify Flow montado pelo Pedro no admin, guiado por print** (o Claude não cria Flow pela API; não propor trocar Flow por marcação na API). Modelo: Order created → createdAt ≥ início AND < fim AND `order.currentSubtotalPriceSet.shopMoney.amount` > valor → **Add order tags** `brinde-<campanha>-<item>` → **Update order note** "🎁 BRINDE …: enviar … {{order.note}}". Duplicar o Flow da campanha anterior e trocar datas/tag/nota.
- Conferência toda manhã (só leitura): pedidos acima do valor com a tag.
- Estoque não é com a gente (a loja vende sem saldo). A Poly é atendimento: não separa pedido.
- **"100 primeiros pedidos"** (óleo de alho do Dia D e do Natal): o Flow não conta. Método do cashback/sorteio: o Claude lista os pedidos pagos do período em ordem de criação (sem reembolsados/teste), separa os 100 primeiros e aplica a tag com o ok do Pedro (lista fora do repositório).

### Brinde digital (PDF)
- Quem envia é a **Sarah**. Nossa parte: depois da campanha, tirar da Shopify (só leitura) a lista dos pedidos pagos que têm direito e entregar ao Pedro para a Sarah. Sem dado de cliente no repositório.

### Sorteio
- Regulamento em página da Shopify (modelo em `novembro-pedro/shopify/sorteio-verme-friday/regulamento.md`), link no FAQ do tema. Sorteio por `sortear.py` (semente = hash da lista). Tarefa-mãe e filha fecham juntas depois do sorteio. Alerta legal (autorização) é do Vitor.

### Criativos
- Estáticos: fundo preto, vermelho e branco; produto **real** ou mão gerada a partir da foto real (sem pessoas/UGC); cada lote com cara nova; sem preço total (só "3x de R$ … sem juros", ou nenhum); Kit Família sem preço; brinde no título sem o valor mínimo. Aprovar o conceito em 4:5 antes de fazer o 9:16. Perguntar a direção visual antes de criar peça.
- Vídeos: só com bruto da Mafe ("não inventar moda"). Editar 1, aprovar, fazer o resto. Comprimir para ~27 MB antes de subir. Cortar fala que não bata com a ficha.
- Drive: subir pelo conector do Google Drive (`create_file` com `base64Content: sha256:<hash>:<caminho>`), funciona sem o token do receptor. Pasta por campanha; o time renomeia para o código do anúncio (ADxxx); versão corrigida com sufixo e tabela APAGAR/MANTER; quem apaga no drive compartilhado é o Pedro.

### Viradas
- Roteiro da virada (modelo `novembro-pedro/roteiro-virada-1111-1211.md`) e **revisão D-1** (descontos, temas × repositório por md5, trava × horário, varredura de páginas no celular, carrinho, Flows por print).
- Link do grupo VIP: testar o **link exato** que a Sarah vai disparar.
- Plano B: desconto não entrou → ativar pela API; tema quebrado → Pedro republica o anterior.

### Alliance
- Marcar "feito" + comentário com link da entrega, só com ok, começando por "(Pedro)". Mãe só fecha com as filhas fechadas. Conferir tarefas arquivadas toda semana.
