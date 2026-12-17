# Teste A/B · Semana da Lua Nova (17/12, pedido do Pedro)

Motivo: dezembro é o pior mês de conversão desde o lançamento. A ideia é testar o tema padrão branco, só com os detalhes da promoção, contra o tema escuro da Lua Nova.

- **A (no ar):** 6b · Lua Nova (170197745883), fundo escuro, home e PDP próprios da campanha.
- **B (pronto, não publicado):** 9 · Lua Nova CLEAN (170342809819), cópia do PADRÃO (08/12), commit c3a42ef9. Muda:
  - barra vermelha no topo ("Semana da Lua Nova · 10% OFF nos protocolos · termina em …") no lugar da barra normal; some sozinha depois de 21/12 23h59;
  - preços com 10% em vermelho (PDP, sticky, mais vendidos, seletores de kit) e selo "10% OFF · Lua Nova";
  - botões de comprar vermelhos;
  - PDP: 10% em 1, 2 ou 3 kits (desconto de kit pausado na Lua Nova); frete grátis acima de R$ 299;
  - carrinho: régua de frete em R$ 299, sem o aviso de desconto de kit.
  - Kit Família fica fora (15% fixo).
  - Tudo marcado com `LUA-CLEAN` no código, e o snippet novo é `vf-lua-clean`.
  - `?vf_lua=off` esconde a promoção para teste.
- **Divisão do tráfego:** pendente de decisão do Pedro (ver diário de 17/12).
