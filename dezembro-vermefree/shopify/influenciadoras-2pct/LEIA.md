# Cupons de influenciadora · 2% somando com o kit (decisão do grupo 09/12, opção C)
Regra: cupom de influenciadora 2% sempre; soma com o desconto de kit (5% em 2 kits, 10% em 3+) e com as campanhas; outros cupons não somam com o cupom nem com o kit.

## Por que mudou o método
- Plano original: etiquetas (productDiscountsWithTagsOnSameCartLine) para dois descontos de produto somarem. **A Shopify recusou: "o plano da loja não permite"** (é recurso de plano maior). Nada foi alterado nessa tentativa.
- Caminho que funciona no plano atual: o cupom da influenciadora vira **desconto no pedido** (items = todos). Desconto de produto (kit) + desconto de pedido (cupom) somam, porque os dois aceitam combinar.

## Feito (09/12, teste)
- JULIACOLARES (DiscountCodeNode/1686139175131): 5% → **2%**, items todos (classe PEDIDO), combina com pedido/produto/frete. Pedro testa no celular com 3 kits.

## Falta (aguarda ok do Pedro depois do teste)
1. Outros ~32 cupons de influenciadora (classe produto, 5%): mesmo ajuste (2%, items todos). DRANAI e KAMI já são de pedido: só 5% → 2%.
2. Campanhas (Dia D 1725466575067, Lua Nova 1725728850139, Natal 1725774495963, todas PEDIDO com combina-pedido = não): passar combina-pedido para **sim**, senão o cupom (agora de pedido) não entra nas campanhas.
3. Para os outros cupons não somarem (com campanha, cupom de influenciadora e kit): 5OFF, ANOVASAUDE10, LIVE8, ALUNO10 (hoje combinam com pedido) e VOLTA, OBRIGADO10 → combina-pedido = não e combina-produto = não.
4. Apagar/ajustar os lembretes de influenciadora 5%↔2% do Dia D, Lua Nova e Natal.
5. Pendente separado: kit soma com os 12% do Dia D (pausar kit nas campanhas?).
