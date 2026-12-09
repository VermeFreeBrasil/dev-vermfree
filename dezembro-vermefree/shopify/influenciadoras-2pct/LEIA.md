# Cupons de influenciadora · 2% somando com o kit (decisão do grupo 09/12, opção C)
Regra: cupom de influenciadora 2% sempre; soma com o desconto de kit (5% em 2 kits, 10% em 3+) e com as campanhas; outros cupons não somam com o cupom nem com o kit.

## Por que mudou o método
- Plano original: etiquetas (productDiscountsWithTagsOnSameCartLine) para dois descontos de produto somarem. **A Shopify recusou: "o plano da loja não permite"** (é recurso de plano maior). Nada foi alterado nessa tentativa.
- Caminho que funciona no plano atual: o cupom da influenciadora vira **desconto no pedido** (items = todos). Desconto de produto (kit) + desconto de pedido (cupom) somam, porque os dois aceitam combinar.

## Feito (09/12, teste)
- JULIACOLARES (DiscountCodeNode/1686139175131): 5% → **2%**, items todos (classe PEDIDO), combina com pedido/produto/frete. Pedro testa no celular com 3 kits.

## Aplicado (09/12, ok do Pedro: "pode aplicar")
1. **33 cupons de influenciadora** (os 30 de `../influenciadoras-5pct/LEIA.md` + DRAVANESSALUDWIG, DRANAI, KAMI): 2%, items todos (classe PEDIDO), combinam com pedido/produto/frete. Sem erro.
2. **Campanhas** Dia D (1725466575067), Lua Nova (1725728850139), Natal (1725774495963): combina-pedido = sim (o cupom de influenciadora entra junto).
3. **Travados** (não somam com campanha, cupom de influenciadora nem kit): 5OFF, ANOVASAUDE10, LIVE8, ALUNO10 (frete continua somando) · VOLTA e OBRIGADO10 (frete continua sem somar, como antes).
4. **Lembretes** de influenciadora 5%↔2% (Dia D, Lua Nova, Natal) reescritos: agora só conferem/reativam os outros cupons; influenciadora não muda mais.

## Ainda aberto
- Kit (5%/10%, produto, combina-pedido = sim) soma com os 12%/10% das campanhas → pausar nas campanhas? (aguarda decisão)
- Influenciadora agora também desconta no óleo de alho (pedido inteiro).
