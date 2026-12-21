# Natal Relâmpago · 24 e 25/12 (VermeFree)

Ficha camp-mwnw0nka-ytq3y v5 (ainda não aprovada para execução): 12% OFF em todo o site, frete grátis sem mínimo, óleo de alho nos 100 primeiros pedidos. Só o cupom de influenciadora acumula (2%).

## Shopify (feito em 02/12, com ok do Pedro)
- Descontos automáticos, de 24/12 03:00Z a 26/12 02:59:59Z:
  - "Natal Relâmpago 24/12 · 12% OFF site todo" (DiscountAutomaticNode/1725774495963), combina com frete
  - "Natal Relâmpago 24/12 · Frete grátis sem mínimo" (1725774528731)
- Cupons: o lembrete de 22/12 (trig_01595fNiCh4NgvTCtDjoGvn4) reativa os 5 cupons com fim em 24/12 02:59:59Z. O de 26/12 (trig_015AmdZ9kQTJfHQfV6zC8Q5A) reativa sem data de fim.
- Influenciadoras: 5%→2% em 24/12 00h05 (trig_01BuTnYHTq8Jbc66bNVSYvky) e 2%→5% em 26/12 00h05.
- Tema 169742696667 "7 · Natal · publicar 24/12 00h · tirar 26/12 00h": cópia do tema do Dia D, sem trava de data, vermelho nas ofertas, avaliações com 10 por página, sem datas da lua.
  - Datas: INI 24/12 00h, FIM 25/12 23h59, barra "vem aí" a partir de 22/12.
  - Copy: hero "Comece o ano novo leve, sem barriga inchada. 12% OFF em tudo, só 48h." · montador "Vermes e parasitas não escolhem idade." · trilho com 7 plantas, fígado, 30 dias com app, Kids sem açúcar · FAQ com sinais e "O que tem no protocolo?".
  - md5: promo 96eb5584 · kits d3ccbd62 · cart 6679fe57
- Supreme (Pedro): 24/12 00h publica o tema do Natal; 26/12 00h volta a cópia do ★ PADRÃO (169687220443).

## Brinde óleo
Usa o método de `../dia-d-1212/brinde-oleo.md` com a tag brinde-natal-oleo. Rodadas em 24/12 08h, 13h e 20h, 25/12 10h e conferência final em 26/12 09h (ok antecipado do Pedro).

## Criativos
5 estáticos em `../../criativos/natal-2412/`.

## 15/12 · tema novo "8 · Natal Relâmpago (sobre PADRÃO 08/12) · publicar 24/12 00h" (OnlineStoreTheme/170254237915)
- Duplicado do 5b (Dia D sobre PADRÃO 08/12: carrinho sem drawer, caixa do óleo no carrinho, Kids legível, Kit Família fora da barra/PDP/menu, vitrine Mais Vendidos, index discount_pct 12/12/12/0). Mesma oferta do Dia D (12%, frete grátis, óleo 100 primeiros).
- Trocas: "Dia D" → "Natal Relâmpago", 12 e 13/12 → 24 e 25/12, INI 24/12 00h, FIM 25/12 23h59, barra "vem aí" desde 22/12, 🌙 → 🎄, hero "Comece o ano novo leve. 12% OFF nos protocolos, só 48h.", "12% OFF em tudo" → "nos protocolos", FAQ com Kit Família 15% fixo.
- md5 no servidor: kits 1f841a84 · cart 3e82a457 · vermelho 26aa4aea · promo atualizado (barra do topo) em 15/12.
- Prévia (?preview_theme_id=170254237915&vf_diad=on): `prints/prev-8-natal-celular.jpg`. Adulto R$ 305,36; Kit Família R$ 1.150 sem desconto.
- O tema antigo "7 · Natal" (169742696667) NÃO deve ir ao ar. Lembretes de 22/12, 24/12 e 26/12 atualizados para o tema 8 e para voltar ao PADRÃO (08/12).
- Supreme (Pedro): 24/12 00h publicar o tema 8; 26/12 00h voltar ao PADRÃO (08/12).

## Conferência 21/12 (pedido do Pedro)

### Descontos
- **Natal 12%** (1725774495963) e **frete grátis sem mínimo** (1725774528731): SCHEDULED, de 24/12 03:00Z a 26/12 02:59:59Z.
  - Valem para Adulto, Kids 2–4, Kids 5–9 e Óleo. O Kit Família fica fora.
- **Influenciadoras em 2%:** somam com o Natal (productDiscounts true).
- **Não somam com o Natal:** 5OFF, VOLTA10-*, DIRECT5 e LIVEDRW. O LIVEDRW vai até 24/12 23h59.
- **Kit Família:** R$ 1.150 com compare-at de R$ 1.353 (15% fixo). Estoque do kit em −53.

### Tema 8 (170254237915)
- **Datas e textos:** INI 24/12 00h, FIM 25/12 23h59, barra "vem aí" desde 22/12. Brinde: 100 primeiros pedidos. FAQ certo.
- **Comparação com o 6b (no ar):** só `layout/theme.liquid` (script do A/B) e `templates/index.json` (home da campanha) diferem. Todas as correções de PDP e carrinho estão no tema 8.
- ⚠️ **Selo errado no Kit Família:** no card da vitrine Mais Vendidos o kit aparece com "-12%".
  - Causa: o CSS em `snippets/vf-1111-promo.liquid:279` põe "-12%" depois de todo preço riscado (`.vf-mv__was::after`).
  - O preço riscado do kit é o compare-at de R$ 1.353, então o selo sai errado.
  - **Corrigido em 21/12** (Pedro: "o kit família sempre está com 15% e não entra nas promos nem acumula"), commit 1954aad8 no tema 8: o card do kit mostra "-15%" em verde e o preço sem o vermelho da promoção.

### Lembretes, ficha e estoque
- **Lembretes agendados:** abertura 24/12 00h05 (2), rodadas do óleo (24/12 08h, 13h e 20h; 25/12 10h), conferência final 26/12 09h e fim do Natal 26/12 00h05 (2).
- **Ficha v5:** sem mudança desde 26/11.
- **Óleo de alho:** estoque em −138. Ainda sem a resposta do Gabriel sobre o estoque físico para os 100 brindes.
- **Supreme:** falta o Pedro agendar 24/12 00h (tema 8) e 26/12 00h (PADRÃO 08/12).
