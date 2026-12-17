# Teste A/B · Semana da Lua Nova (17/12, pedido do Pedro)

Motivo: dezembro é o pior mês de conversão desde o lançamento. A ideia é testar o tema padrão branco, só com os detalhes da promoção, contra o tema escuro da Lua Nova.

- **A (no ar):** 6b · Lua Nova (170197745883), fundo escuro, home e PDP próprios da campanha.
- **B (pronto, não publicado):** 9 · Lua Nova CLEAN (170342809819), cópia do PADRÃO (08/12), commit c3a42ef9. Muda:
  - barra vermelha no topo ("Semana da Lua Nova · 10% OFF nos protocolos · termina em …") no lugar da barra normal; some sozinha depois de 21/12 23h59;
  - preços com 10% em vermelho (PDP, sticky, mais vendidos, seletores de kit) e selo "10% OFF · Lua Nova";
  - botões de comprar vermelhos;
  - PDP: 10% em 1, 2 ou 3 kits (desconto de kit pausado na Lua Nova); frete grátis acima de R$ 299;
  - carrinho: régua de frete em R$ 299, sem o aviso de desconto de kit.
  - banner em imagem feito no Higgsfield (17/12; arquivos da Shopify vf-lua-nova-banner-desktop.jpg 2240x960 e vf-lua-nova-banner-mobile.jpg 1080x1350), no lugar do banner em código;
  - (antes) banner vermelho "As promoções desta semana" logo antes do bloco dos médicos, na home e nas PDPs do Adulto e dos Kids (snippet `vf-lua-banner`, render no topo de `vf-curadoria`, commit 5778d212): 10% OFF, frete grátis acima de R$ 299 e manual em PDF acima de R$ 500, com contagem e botão;
  - Kit Família fica fora (15% fixo).
  - Tudo marcado com `LUA-CLEAN` no código, e o snippet novo é `vf-lua-clean`.
  - `?vf_lua=off` esconde a promoção para teste.
- **Divisão 50/50 (Pedro, 17/12):**
  - snippet `vf-ab-split` no `<head>` do 6b (commit c307da4f, **aguarda publicação**);
  - sorteio no 1º acesso, guardado no cookie `vf_ab` por 30 dias;
  - o grupo B é levado ao tema 9 por `?preview_theme_id=170342809819&pb=0`, sem barra de prévia;
  - robôs não são redirecionados; para forçar um grupo, usar `?vf_ab=a` ou `?vf_ab=b`;
  - desliga sozinho em 21/12 às 23h59.
- **Medição:** o carrinho recebe o atributo "Teste A/B Lua Nova" = A ou B, que aparece no pedido. Comparar pedidos e faturamento por grupo (o tráfego é dividido ao meio). Pedidos sem o atributo vieram direto por link de carrinho (ex.: página da live).
- **Teste de 17/12 (navegador real):**
  - a prévia do tema 9 segue ao navegar, sem barra de prévia;
  - carrinho com R$ 312,30 (Lua Nova aplicada) e atributo B;
  - o checkout abre normal.
