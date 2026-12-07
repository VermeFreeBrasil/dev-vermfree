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

## Página da oferta · montada 07/12 (falta publicar o tema)
- Template `templates/page.oferta-live.liquid` no ★ PADRÃO (commit Shopify 13a37748 + ajuste), `layout none`, noindex, mesmo visual da captura aula.vermefree.com.br (Gabriel): #0b3b2c, #c6f24e, Inter Tight 800 + Inter, retrato redondo com anel lima.
- Foto do médico: Shopify Arquivos `live-oferta-medico-circ.jpg` (cópia de aula.vermefree.com.br/dr-circ.jpg). A captura não diz o nome do médico; a oferta segue igual ("o médico da aula").
- Página Shopify `oferta-aula-segundo-cerebro` (Page/169035038939), **não publicada**. Prévia: qualquer página publicada com `?view=oferta-live`.
- Cards: Adulto, Kids 2–4, Kids 5–9, Kit Família, preço −10% calculado do preço atual, 3x sem juros, botão `/cart/VARIANTE:1?discount=LIVEDRW` (vai direto ao checkout com o cupom). Contagem até 11/12 23h59; depois os botões somem e aparece "a oferta da aula terminou".
- Prévias: `prev-desktop.jpg`, `prev-celular.jpg`.
