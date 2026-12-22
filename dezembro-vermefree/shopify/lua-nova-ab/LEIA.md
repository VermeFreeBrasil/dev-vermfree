# Teste A/B · Semana da Lua Nova (17/12, pedido do Pedro)

Motivo: dezembro é o pior mês de conversão desde o lançamento. A ideia é testar o tema padrão branco, só com os detalhes da promoção, contra o tema escuro da Lua Nova.

- **A (no ar):** 6b · Lua Nova (170197745883), fundo escuro, home e PDP próprios da campanha.
- **B (pronto, não publicado):** 9 · Lua Nova CLEAN (170342809819), cópia do PADRÃO (08/12), commit c3a42ef9. Muda:
  - barra vermelha no topo ("Semana da Lua Nova · 10% OFF nos protocolos · termina em …") no lugar da barra normal; some sozinha depois de 21/12 23h59;
  - preços com 10% em vermelho (PDP, sticky, mais vendidos, seletores de kit) e selo "10% OFF · Lua Nova";
  - botões de comprar vermelhos;
  - PDP: 10% em 1, 2 ou 3 kits (desconto de kit pausado na Lua Nova); frete grátis acima de R$ 299;
  - carrinho: régua de frete em R$ 299, sem o aviso de desconto de kit.
  - **hero da home:** o 1º slide (antes "banner-1-adulto") virou o banner da Lua Nova feito no Higgsfield. Arquivos da Shopify: `vf-lua-nova-hero-desktop.jpg` (2064x1152) e `vf-lua-nova-hero-mobile.jpg` (1344x1800). O clique leva a /#vf-protocolos. Pedido do Pedro em 17/12. Os arquivos `vf-lua-nova-banner-*` (21:9 e 4:5) ficaram sem uso;
  - banner vermelho em código "As promoções desta semana" logo antes do bloco dos médicos, na home e nas PDPs do Adulto e dos Kids (snippet `vf-lua-banner`, render no topo de `vf-curadoria`, commit 5778d212): 10% OFF, frete grátis acima de R$ 299 e manual em PDF acima de R$ 500, com contagem e botão;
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
- **Publicado em 17/12, por volta das 15h15** (ok do Pedro), com o tema 6b republicado com `vf-ab-split`.
  - Teste no site real: 12 visitantes novos ficaram 4 em A e 8 em B. O sorteio é aleatório e o cookie fica.
  - Um visitante do grupo B continua no tema 9 na PDP e no carrinho, que é marcado B. O grupo A tem o carrinho marcado A.
- Lembretes: parcial em 19/12 às 10h13 e resultado final em 22/12 às 10h13.

## Resultado final (22/12)
Pedidos pagos de 17/12 15h15 a 21/12 23h59. Sem reembolsados (#5375, do B) e sem teste.

| Grupo | Pedidos | Faturamento | Ticket médio |
|---|---|---|---|
| A · 6b escuro | 27 | R$ 11.746,62 | R$ 435,06 |
| B · 9 clean | 27 | R$ 13.837,90 | R$ 512,51 |
| Sem atributo (live, links diretos) | 5 | R$ 1.599,30 | R$ 319,86 |

- **Pedidos:** empate (27 × 27).
- **Ticket e faturamento:** o B ficou 17,8% acima.
- A diferença vem de poucos pedidos grandes no B (R$ 1.249, R$ 1.073 e R$ 975). Com 27 pedidos por grupo, não dá para concluir. É só uma indicação a favor do clean no ticket.
- **Natal:** não trocar o visual do tema 8 (24–25/12). O tema já está conferido, e o recesso pede nada de mudança de tema.
- **Depois do Natal:** repetir o clean × escuro como teste da rotina (irz5t), por mais tempo, para confirmar.
