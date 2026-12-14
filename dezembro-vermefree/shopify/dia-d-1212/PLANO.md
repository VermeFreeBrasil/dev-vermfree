# Dia D · 12/12 00h → 13/12 23h59 · plano (01/12)

Ficha v3 (Vitor, 26/11, **não aprovada para execução**): 12% OFF no site todo · frete grátis sem mínimo · 1 óleo de alho nos 100 primeiros pedidos · só a influenciadora acumula (2%) · última chance 13/12 20h · sem cashback nem sorteio. Meta R$ 120 mil.

## Preços com 12% (centavos para baixo, igual ao carrinho)
| Produto | De | Por | 3x |
|---|---|---|---|
| Adulto | 347,00 | 305,36 | 101,78 |
| Kids 5–9 | 389,00 | 342,32 | 114,10 |
| Kids 2–4 | 270,00 | 237,60 | 79,20 |
| Kit Família | 1.150,00 | 1.012,00 | 337,33 |

## Tarefas (Alliance) e ordem
1. **Tema** (mcp-1795711341176-11-eaff9, 09/12 18h): duplicar ★ PADRÃO (169143533787) + peças de campanha do Free Monday (169093464283) adaptadas: 12% fixo (sem escada), frete grátis sem mínimo, óleo de alho 100 primeiros, liga 12/12 00h e desliga 13/12 23h59 sozinho, aviso 13/12 20h "última chance" e 23h "última hora". Pedro agenda no Supreme.
2. **Oferta e frete** (…-12-a09bd, 09/12): desconto automático ORDER 12% e frete grátis sem mínimo agendados (12/12 03:00Z → 14/12 02:59:59Z); cupons proibidos pausados com reativação agendada; influenciadoras 5%→2% às 00h05 de 12/12 e 2%→5% às 00h05 de 14/12 (na mão, com ok).
3. **Brinde óleo de alho** (…-13-c29d6, 09/12): método dos "100 primeiros" (listar pedidos pagos em ordem e aplicar tag com ok). Estoque com o Vitor (P5).
4. **5 estáticos** (mcp-1795711145454-10-02094, 08/12 18h) e **10 vídeos** (bruto 07/12).
5. **Reverter** (…-3-c5c6b, 14/12 12h).

## Decisões pendentes
- Visual do tema e dos estáticos (Black acabou: voltar ao verde da marca com a lua?).
- Barra "vem aí" de 08 a 11/12? (P9)
- Aprovação da ficha (P12) e descontos de kit (P4): no Dia D os cartões 1/3/5 ficam todos em 12%.

## Descontos criados (01/12, ok do Pedro) — status AGENDADO
| Desconto | ID | Início → fim | Combina com |
|---|---|---|---|
| Dia D 12/12 · 12% OFF site todo (automático, classe pedido, todos os itens) | DiscountAutomaticNode/1725466575067 | 12/12 03:00Z → 14/12 02:59:59Z (12/12 00h → 13/12 23h59) | produto ✓ · frete ✓ · pedido ✗ (mesmo padrão da Verme Friday) |
| Dia D 12/12 · Frete grátis sem mínimo (automático, Brasil todo) | DiscountAutomaticNode/1725466607835 | idem | pedido ✓ · produto ✓ |

Conferência de cupons ativos contra o 12%:
- **Somam** (classe produto que aceita pedido): os ~30 cupons de influenciadora (5%, cai para 2% no dia, na mão) e "Upsell Óleo de Alho 15% OFF (link pós-compra)".
- **Não somam** (classe pedido): 5OFF, LIVE8, ANOVASAUDE10, ALUNO10, VOLTA, OBRIGADO10, VERMEFREE10, avaliações 5%/10%. Todos ≤ 10%, então o cliente fica com os 12%.
- **Não somam mas valem mais que 12%** (o cliente pode trocar o 12% por eles): Presente15 (15%) e Quiz 3 kits (15%).

### Cupons pausados no Dia D (01/12, ok do Pedro)
Presente15, Quiz 3 kits 15% e Upsell Óleo de Alho 15%: `endsAt` = 12/12 02:59:59Z (antes era sem fim). Reativar em 14/12 (endsAt null).
Lembretes agendados neste chat: 12/12 00h05 (influenciadoras 5%→2%) e 14/12 00h05 (2%→5% + reativar os 3 cupons). Os dois pedem o ok do Pedro antes de executar.

### Ajuste do tema (01/12, pedido do Pedro)
- **Sem trava de data:** publicado, o tema mostra a campanha inteira na hora (não tem mais barra "vem aí" nem liga/desliga por data). `?vf_diad=off` só esconde para teste. Publicar no Supreme em **12/12 00h** e voltar o ★ PADRÃO em **14/12 00h**.
- **Vermelho nas ofertas** (snippet novo `vf-diad-vermelho`): selo Dia D, "12% OFF", preços com desconto, −12%, riscado, economia, brinde do óleo, faixa do carrinho. Fundo preto e verde continuam; botões de compra seguem verdes.
- md5 no tema: promo 8a5dde65 · vermelho c3d742e9 · kits b4811553 · cart d308b1c4.

### Avaliações Judge.me: todas, 10 por página (01/12, pedido do Pedro)
- Antes: a página do produto mostrava só as 5 mais recentes (o metafield `judgeme.review_widget_data` do Judge.me só traz a 1ª página de 5).
- Agora: snippet novo `vf-jdgm-paginas` (renderizado no fim de `vf-jdgm-rev-media-assets`) busca no Judge.me público (`cdn.judge.me/reviews/reviews_for_widget`, CORS liberado) 10 por página e desenha no mesmo card, com barra ‹ 1 2 3 ›. Se o Judge.me não responder, ficam os 5 cards da Shopify.
- Testado no tema Dia D: Adulto 21 avaliações = páginas 10 + 10 + 1; Kids 5–9 (2 avaliações) sem barra.
- Falta no ★ PADRÃO: tema publicado não aceita escrita pela API.
- **Cópia do ★ PADRÃO com a correção (01/12, ok do Pedro):** "★ PADRÃO + todas as avaliações · volta em 14/12" (OnlineStoreTheme/169687220443), duplicada do ★ PADRÃO 169143533787 em 01/12 ~14h15. Recebeu só `vf-jdgm-paginas` (novo) e a linha no fim de `vf-jdgm-rev-media-assets`. Testado: Adulto 10 + 10 + 1, Kids 5–9 sem barra. **É o tema que volta ao ar em 14/12 00h** no lugar do ★ PADRÃO (Supreme). Se alguém mexer no ★ PADRÃO até lá, a mudança precisa ser repetida na cópia.

## Conferência 08/12 (só leitura, antes do Vitor checar em 09/12)
- Ficha v3 (26/11) igual ao montado, **ainda sem aprovação para execução**.
- Descontos: 12% OFF (automático) e frete grátis sem mínimo = SCHEDULED, 12/12 00h → 13/12 23h59. Presente15, Quiz 3 kits 15% e Upsell Óleo 15% saem sozinhos em 11/12 23h59 e voltam em 14/12 (lembrete, com ok).
- Temas: Dia D (169686139099) e a cópia que volta 14/12 (169687220443) já com 3x sem juros (07/12). Publicação no Supreme (12/12 00h e 14/12 00h) é do Pedro: não dá para conferir daqui.
- Agendados neste chat: conferência 12/12 00h05 e 14/12 00h05 (esta atualizada para esperar a cópia), influenciadoras 5→2% (12/12 00h05) e 2→5% + reativar cupons (14/12 00h05), óleo 12/12 08h/13h/20h, 13/12 10h, final 14/12 09h.
- LIVEDRW sai 11/12 23h59 (antes do Dia D); ALUNO12 volta 12/12 00h01 (não soma com o 12%: classe pedido sem combinação).

## Conferência 10/12 (só leitura, pedido do Pedro)
- **Descontos ok:** 12% (ORDER, todos os itens) e frete grátis sem mínimo SCHEDULED 12/12 00h → 13/12 23h59. Presente15, QUIZ15 e OLEO20 saem 11/12 23h59. LIVEDRW 10/12 21h → 11/12 23h59. ALUNO12 pausado (volta 12/12 00h01, 12% classe produto, não soma).
- **Somam com os 12%:** 33 cupons de influenciadora (2%, pedido) ✅ ficha · **descontos de kit 5% (2) e 10% (3+)** (produto, ativos desde 08/12) ⚠️ fora da ficha.
- **Não somam (fica o maior):** 5OFF, LIVE8, ANOVASAUDE10, ALUNO10, VOLTA, VOLTA5, VOLTA10-*, OBRIGADO10, AVALIEI5/10, VERMEFREE10 (até 13/12), QUIZ10, QUIZ12 (12%, até 14/12), ALUNO12, bump do óleo 15%, CASA5.
- **Preços:** Adulto 347 → 305,36 (3x 101,79) · Kids 2–4 270 → 237,60 · Kids 5–9 389 → 342,32 · Família 1.150 → 1.012,00. Tema Dia D mostra 3 un. = R$ 916,08 e 5 un. = R$ 1.526,80 (12%), mas o checkout cobraria 10% do kit + 12% = R$ 824,47 e R$ 1.374,12: o site mostra um valor e o checkout cobra outro.
- **Contador:** antes de 12/12 conta até a abertura; de 12/12 00h conta até 13/12 23h59:59. Ok.
- ⚠️ **Tema no ar mudou:** desde 08/12 ~19h o MAIN é "PADRÃO (08/12)" (169970335963), criado fora deste chat, com ~20 arquivos diferentes do ★ PADRÃO (home com "Mais Vendidos", barra de anúncio, PDP, templates). O tema do Dia D e a cópia que volta 14/12 (169687220443) foram feitos sobre o ★ PADRÃO de 07/12 e **não têm essas mudanças**. Voltar a cópia em 14/12 desfaria o trabalho de 08/12.
- Supreme (agendamento dos temas) não dá para conferir daqui.

## Ajustes de 10/12 à tarde (ok do Pedro)
- **Descontos de kit pausados no Dia D:** 1656398315739 (10% 3+) e 1704147189979 (5% 2) com endsAt 12/12 02:59:59Z. Religar 14/12 00h01 (lembrete trig_012uSyAV5sVsc7w8HTxHtJz1, endsAt null). Assim o checkout bate com o tema (12% em 1, 3 e 5 unidades).
- **Tema novo do Dia D:** "5b · Dia D (sobre PADRÃO 08/12) · publicar 12/12 00h" (OnlineStoreTheme/170065199323), duplicado do tema no ar "PADRÃO (08/12)" (169970335963) + Dia D: vf-1111-promo/kits/cart, vf-diad-vermelho, vf-sem-datas-lua, vf-jdgm-paginas (+ render em vf-jdgm-rev-media-assets), parcela 3x arredondada em vf-kit-selector/vf-protocolos-velaris/page.protocolos-kids, "Mais Vendidos" da home com 12% riscado. Commit 9ed93dc1. Prévia conferida (home e PDP Adulto).
- **Supreme:** 12/12 00h publicar o **5b** (não o "5 · Dia D" antigo 169686139099) · 14/12 00h voltar o **PADRÃO (08/12)** (169970335963), não a cópia 169687220443.
- Conferências 12/12 e 14/12 e o lembrete pós Dia D atualizados com os temas novos.
- Ficaram 6 arquivos `assets/xfer-*.txt` no tema antigo 169686139099 (sem uso; a API não deixa apagar). Pode apagar pelo admin ou ignorar.
- O tema antigo do Dia D tinha o pixel Parkour **ligado**; o PADRÃO (08/12) e o 5b deixam desligado (igual ao site no ar hoje).
- ⚠️ Lua Nova (169733456091) e Natal (169742696667) também foram feitos sobre o ★ PADRÃO antigo: mesma situação, refazer sobre o PADRÃO (08/12) antes de 15/12.
- **10/12 noite (Pedro):** no tema 5b, o montador "Monte o pedido da casa" da home saiu; no lugar entrou a vitrine "Mais Vendidos" do PADRÃO (08/12) com visual do Dia D (cards escuros, selo e preço em vermelho, -12%, botão verde). A seção #vf-protocolos é movida para dentro de #ve-monte por script (os botões "Comprar" que apontam para #ve-monte continuam funcionando). Parcela da vitrine arredondada (101,79). Commit 1fd92343.

## Conferência final 11/12 ~16h30 (pedido do Pedro)
- Descontos: 12% e frete SCHEDULED 12/12 00h → 13/12 23h59 · kit 5%/10% ACTIVE até 11/12 23h59 (pausa ok) · Presente15, QUIZ15, OLEO20 e LIVEDRW terminam 11/12 23h59 · ALUNO12 expirado (volta 12/12 00h01, não soma).
- Produtos ativos e à venda: Adulto 347, Kids 2–4 270, Kids 5–9 389, Kit Família 1.150 (riscado 1.353). Óleo de alho: **sem estoque no site** (indisponível para venda; estoque −111). O brinde é por tag/nota, não depende do site, mas precisa ter óleo físico (P5, Vitor).
- Tema 5b: em 11/12 02h49–02h51 outra sessão aplicou as mesmas mudanças no PADRÃO (08/12) e no 5b (carrinho lateral novo, pdp-main, montador, cta-final, theme.liquid…). Comparação arquivo a arquivo: o 5b é igual ao tema no ar, mais só os arquivos do Dia D. theme.liquid ainda renderiza o vf-1111-promo (barra, home, pdp).
- Link da PDP agora "Ver todos os protocolos com 12% OFF →" (commit 9a1217ad).
- Carrinho lateral novo (vf-cart-drawer) não tem o visual do Dia D; os descontos automáticos aparecem nele normalmente.
- 14/12 00h01: descontos de kit (5% e 10%) religados, ACTIVE sem data de fim.
