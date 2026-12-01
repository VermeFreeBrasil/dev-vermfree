# Dia D 12/12 · Brinde óleo de alho nos 100 primeiros pedidos

Ok do Pedro em 01/12: rodadas agendadas e **ok antecipado** para aplicar tag e observação sem pedir a cada rodada (mandar o resultado depois). Sem mensagem ao Vitor (Pedro resolve estoque e expedição).

## Regra
- Conta: pedidos **pagos** (financial status PAID ou PARTIALLY_PAID) criados de **12/12 00h00 a 13/12 23h59 (-03:00)**, em ordem de `createdAt`.
- Fora: teste (tag `teste`/equipe, e-mail da equipe, total R$ 0), cancelados e reembolsados. Pedido Pix pago depois entra na posição da criação.
- 1 óleo por pedido, só os 100 primeiros. Para no 100º ou às 23h59 de 13/12.

## Cada rodada
1. Query (só leitura): `orders(first: 250, sortKey: CREATED_AT, query: "created_at:>='2026-12-12T03:00:00Z' created_at:<='2026-12-14T02:59:59Z'")` com id, name, createdAt, displayFinancialStatus, cancelledAt, tags, note, totalPriceSet.
2. Filtra conforme a regra, numera 1…N e pega os que estão entre 1 e 100 **sem** a tag `brinde-diad-oleo`.
3. Para cada um: `tagsAdd(id, ["brinde-diad-oleo"])` e `orderUpdate` com note = "🎁 BRINDE DIA D: enviar 1 óleo de alho" + nota anterior (se houver).
4. Confere: contagem com a tag = min(100, pagos válidos).
5. Mensagem ao Pedro: "chegamos a X de 100" (+ quantos marcados nesta rodada). Ao chegar a 100: avisar para a Sarah parar de falar do óleo nos grupos.
6. Nenhum dado de cliente no repositório (só números e nº de pedidos no diário, se precisar).

## Rodadas agendadas (send_later)
12/12 08h · 12/12 13h · 12/12 20h · 13/12 10h · 14/12 09h (final: confere tudo e fecha a #22 com ok).
