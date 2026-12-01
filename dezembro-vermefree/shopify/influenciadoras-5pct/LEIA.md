# Cupons de influenciadora: 2% → 5% em 01/12 00h05 (31 cupons)

Ok do Pedro: 30/11 ~10h50 ("pode aplicar os 29 cupons").
Não aplicado na hora porque o Free Monday ficou no ar até 30/11 23h59, e durante a campanha a influenciadora fica em 2% (regra da ficha).
Aplicação agendada para 01/12 00h05, junto com a conferência da virada.

## Antes (lido na Shopify em 30/11 10h50)

Todos estão em `DiscountCodeBasic` ACTIVE, sem fim, 2%, itens = DiscountProducts, e somam com pedido, produto e frete.

| Código | Id (DiscountCodeNode) |
|---|---|
| JULIANA | 1657076482267 |
| BRUNA | 1657076711643 |
| VICTORIA | 1662450761947 |
| FLANADONATO | 1685789901019 |
| LUDI | 1686138978523 |
| MAGNO | 1686139076827 |
| RENATORUSSI | 1686139142363 |
| JULIACOLARES | 1686139175131 |
| JOINGLE | 1686139306203 |
| DRDIOGOL | 1686139371739 |
| FLAVIATELES | 1686139470043 |
| OSVALDO | 1686139568347 |
| DRAGIOVANNAE | 1688980062427 |
| DRAGRACE | 1691655307483 |
| DRROBSON | 1693869637851 |
| DREGLIFE | 1693872226523 |
| DRGIBRAN | 1694517067995 |
| CEMBRANELLI | 1706084073691 |
| LUDTRIPODI | 1706266919131 |
| ANDREZZA | 1710014365915 |
| DRALORENA | 1710061027547 |
| IORDAN | 1710170833115 |
| VECCHI | 1710174830811 |
| IZALACERDA | 1710174994651 |
| DEBORAHBOFF | 1710175027419 |
| CLEYARBS | 1712531341531 |
| JUDUARTEMENDES | 1713993449691 |
| DRABIANCA | 1715244695771 |
| DRAFLAVIA | 1715476168923 |

| ANNANICACIO | 1717544845531 |
| DRAVANESSALUDWIG (Creator Club) | 1717347877083 |

Os 2 últimos não estavam na lista de 03/11, mas foram baixados de 5% para 2% em 05/11 com ok do Pedro (novembro-pedro/diario/2026-11-05.md, ~12h20). Por isso voltam junto: são 31.

## Depois
Mudança: só `customerGets.value.percentage` de 0.02 para 0.05 (`discountCodeBasicUpdate`). Produtos e combinações continuam iguais.
Para voltar: mesma mutação com 0.02.

**Aplicado em 01/12 ~00h10 (03:10Z):** 31/31 com `discountCodeBasicUpdate` (JULIANA primeiro, depois os 30 em lote), 0 erros.
Lidos de volta: 31/31 ACTIVE, percentage 0.05, itens DiscountProducts, combinações pedido/produto/frete = true (iguais a antes).
