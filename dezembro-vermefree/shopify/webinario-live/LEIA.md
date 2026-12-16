# Webinário Dr. William · oferta da live (tarefas 6f81f cupom, c9c3f página)

Pedro, 07/12: cupom vale até **sex 11/12 23h59** (não bate com o Dia D), em **todos os produtos**, brinde pelo mesmo método do Dia D.
Ficha da oferta do webinário no Alliance (camp-1796243026445-1f349a80) ainda vazia (v1, não aprovada); oferta tirada das descrições das tarefas (04/12): 10% de desconto + óleo de alho para os 20 primeiros pedidos + manual da desparasitação.

## Cupom (criado 07/12)
- Código **LIVEDRW** · DiscountCodeNode/1727144591579 · status SCHEDULED.
- 10% em todos os produtos, qualquer cliente, sem pedido mínimo, sem limite de uso.
- Entra **qui 10/12 21h00** e sai **sex 11/12 23h59:59** (America/Sao_Paulo).
- Não soma com outros descontos de produto ou de pedido; **soma com frete** (para não perder o frete grátis acima de R$ 399).

## Brinde óleo de alho · 20 primeiros (mesmo método de `../dia-d-1212/brinde-oleo.md`)
- Conta: pedidos **pagos** (PAID ou PARTIALLY_PAID) com o código LIVEDRW, criados de 10/12 21h00 a 11/12 23h59 (-03:00), em ordem de criação. Fora: teste/equipe, cancelados, reembolsados, total R$ 0.
- 1 óleo por pedido, só os 20 primeiros. Tag `brinde-live-oleo` + nota "🎁 BRINDE LIVE DR. WILLIAM: enviar 1 óleo de alho" (antes da nota existente).
- Query: `orders(first: 250, sortKey: CREATED_AT, query: "discount_code:LIVEDRW created_at:>='2026-12-11T00:00:00Z' created_at:<='2026-12-12T02:59:59Z'")`.
- Ao chegar a 20: avisar o Pedro para a Sarah parar de falar do óleo no grupo.
- Rodadas agendadas: 10/12 23h · 11/12 10h · 11/12 16h · 11/12 22h · 12/12 09h30 (final: confere e fecha a 6f81f com ok).
- Nenhum dado de cliente no repositório.

## Página da oferta (c9c3f) · a fazer
Escondida, fora do menu, com kit, preço, bônus, botão, contagem até 11/12 23h59 e bloco curto do Dr. William.

## Página da oferta · NO AR em https://vip.vermefree.com.br/oferta (07/12, Pedro escolheu a vip)
- Fonte: `novembro-pedro/vip-site/oferta/index.html`, gerada por `oferta/gerar.py` (preços e variantes fixos: Adulto 347 → 312,30 · Kids 2–4 270 → 243,00 · Kids 5–9 389 → 350,10 · Kit Família 1.150 → 1.035,00; se o preço mudar na loja, gerar de novo e publicar).
- Vercel, projeto vip-vermefree, produção dpl_G3CUjDgzh1aDmetFB4ds1bwLkSK8 (manteve index.html e api/lead.js iguais aos de outubro, por sha; a página /live em stand-by NÃO foi publicada).
- Mesmo visual da captura aula.vermefree.com.br (Gabriel), mesmo pixel da Meta (2239781696850189): PageView e InitiateCheckout no botão; UTMs da URL passam para o checkout.
- Antes de qui 10/12 21h mostra só "A oferta abre durante a aula" (a ficha proíbe preço antes do pitch). Prévia completa: `?previa=1`. Depois de 11/12 23h59: "A oferta da aula terminou".
- Botões: `https://vermefree.com.br/cart/VARIANTE:1?discount=LIVEDRW` (checkout com o cupom).
- A versão montada antes na Shopify (página e template) foi apagada.
- Prévias: `prev-desktop.jpg`, `prev-celular.jpg` (da versão Shopify, mesmo layout).

## v2 (07/12, pedido do Pedro): só o Protocolo Adulto + seletor de 1, 2 ou 3 kits
- 1 kit R$ 312,30 · 2 kits R$ 624,60 · 3 kits R$ 936,90 (−10%); a partir de 2 kits mostra "frete grátis neste pedido" (≥ R$ 399).
- Botão: `https://vermefree.com.br/cart/48772143415515:QTD?discount=LIVEDRW`. Kids e Kit Família saíram da página.
- sha1 do oferta/index.html v2: aedee6572c6e5185a6938f411c2d7d9d9071dac6 · prévias `prev-v2-desktop.jpg`, `prev-v2-celular.jpg`. Publicada em produção 07/12: dpl_CEkqATjsVkZm6eTWS7vnVjiU2uaM (conferida no ar).

## v3 (07/12, pedido do Pedro): parcela, cupom, economia e urgência em destaque · publicada
- Parcela grande como preço principal (3x sem juros), à vista menor; selo "CUPOM LIVEDRW · 10% OFF já aplicado"; "Você economiza R$ X"; faixa vermelha fixa no topo com contagem; "termina sexta 23h59 · faltam…" sob o botão; barra fixa no celular com a parcela e a contagem.
- sha1 412a553e9f229b6b79fa8c475097cf4816c45b00 · produção dpl_4YcLfbxxEJiTSD2krqiyNwE42is4 (conferida no ar) · prévias `prev-v3-celular.jpg`, `prev-v3-desktop.jpg`.

## ALUNO12 pausado durante a oferta da live (Pedro, 07/12)
- ALUNO12 (12%, DiscountCodeNode/1708558516443) tinha fim em 15/12; endsAt mudado para **qui 10/12 21h00** (para sozinho na abertura do LIVEDRW).
- Volta agendada (send_later trig_01WC9Vd1KbLSpTteHmAViyKU): sáb 12/12 00h01 → endsAt de novo 15/12 02:59:59Z (fim original).
- Também existe LIVE8 (8%) ativo; não mexido (menor que o LIVEDRW).
- 12/12 00h01: ALUNO12 reativado (ACTIVE, fim 15/12 02:59:59Z, como antes). Brinde da live: 8 de 20 na rodada de 11/12 22h (#5228 já com o óleo como item, pelo agendamento do outro chat).

## 2ª live Dr. William · qui 17/12 20h30 (15/12, ok do Pedro: "usa o LIVEDRW mesmo")
- LIVEDRW (DiscountCodeNode/1727144591579) reprogramado: SCHEDULED de **qui 17/12 21h00** a **sáb 19/12 23h59:59** (2026-12-18T00:00:00Z → 2026-12-20T02:59:59Z). 10%, agora classe PRODUTO só em Adulto, Kids 2–4, Kids 5–9 e Óleo (**Kit Família fora**, regra do Pedro de 14/12). Não soma com outro desconto de produto/pedido (a Lua Nova 10% roda junto até 21/12: vale o melhor); soma com frete.
- Brinde: contagem **recomeça** (20 primeiros pagos válidos da janela), tag `brinde-live2-oleo`, nota "🎁 BRINDE 2ª LIVE DR. WILLIAM: enviar 1 óleo de alho". Rodadas (send_later nesta sessão): 17/12 23h · 18/12 10h, 16h, 22h · 19/12 12h, 22h · 20/12 09h30 final (propõe fechar b96ef). O agendamento do outro chat da 1ª live não está ativo.
- Página vip.vermefree.com.br/oferta: datas trocadas (abre qui 17/12 21h, fecha sáb 19/12 23h59) e frete grátis acima de R$ 299 (regra da Lua Nova, válida até 21/12; 1 kit já ganha frete). gerar.py igual ao index.html. Produção dpl_DLgii2eWri5wxUPaVCTADhpNeUFm (sha1 617354939afa6f81ded8aecd67ec1a0a36040b3b conferido na Vercel).

### Teste da 2ª live (16/12)
- Página de oferta: testada no celular em modo prévia (?previa=1). Os botões de 1, 2 e 3 kits levam ao carrinho com LIVEDRW e mostram R$ 312,30, 624,60 e 936,90. Frete grátis aparece em todos, o contador fecha sábado 19/12 23h59 e não há erro na página.
- LIVEDRW está agendado de 18/12 00:00Z a 20/12 02:59:59Z, com 10% nos 4 produtos (Kit Família fora). Combina só com o frete.
- Produto Adulto: R$ 347, ativo, vendendo.
- Lua Nova (10% automático) vai até 22/12 e não soma com o LIVEDRW. O cliente paga 10% de qualquer jeito, mas o checkout pode avisar "não foi possível usar LIVEDRW". O preço fica certo. Há um lembrete para conferir no carrinho às 21h05 de 17/12.
- Cupom de influenciadora não soma com o LIVEDRW (os dois não combinam com desconto de pedido).
- Rodadas do brinde de óleo (tag brinde-live2-oleo, 20 primeiros):
  - 17/12 23h;
  - 18/12 10h, 16h e 22h;
  - 19/12 12h e 22h;
  - conferência final 20/12 09h30.
