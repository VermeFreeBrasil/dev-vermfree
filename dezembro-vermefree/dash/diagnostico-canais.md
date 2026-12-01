# #19 · Dash de resultados da VermeFree · diagnóstico (30/11, só leitura)

## Onde fica
- Tela: Lovable "VermFree Analytics" (projeto 675e7bc9-5e87-4bc8-b2cb-50569f129d75; páginas Vendas, Campanhas, Cupons, Estoque, Metas, Setores, Placar, Admin).
- Regras e números: função `dashboard-api` no Supabase da VermeFree (xwusvksjnwydliicjveu). O canal sai de `categoriaCanal(utm_source)` e a venda vem da tabela `compra_aprovada` (Shopify + Guru, via n8n).
- O repositório local `dev-vermfree/src` é um esqueleto mais antigo; o dash real é o do Lovable + a função.

## Por que os canais "puxam errado" (pedidos pagos de nov/2026, sem dado de cliente)
| utm_source | pedidos | R$ | Cai hoje em | Deveria cair em |
|---|---|---|---|---|
| ig (68 de 71 com id de anúncio) | 71 | 32.694 | Instagram (junto com orgânico) | Meta Ads (pago) |
| fb (17 de 17 com id de anúncio) | 17 | 6.409 | Facebook | Meta Ads (pago) |
| insta_org / instagram | 32 | 14.774 | Instagram | Instagram orgânico |
| whatsapp_org / whatsapp_api | 218 | 113.386 | WhatsApp (tudo junto) | Grupos / WhatsApp API (separados, como a aba Automações já faz) |
| insta_orgjlj6…, whatsapp_orgjlj6…, fbjlj6…, igjlj6…, organicjlj6… (sufixo grudado) | 7 | 3.939 | Outros | o canal do começo do texto |
| activecampaign | 3 | 1.592 | Outros | E-mail |
| {{site_source_name}} (macro do Meta não preenchida) | 1 | 771 | Outros | Meta Ads (pago) |
| google (só 3 de 110 com id) | 110 | 54.978 | Google | separar Google Ads × Google orgânico (falta regra) |
| vazio | 97 | 49.842 | Direto | Direto (ok) |

Resumo: o tráfego pago do Meta aparece dividido em "Instagram" (misturado com o orgânico) e "Facebook"; WhatsApp mistura Grupos e API; 11 pedidos caem em "Outros" por grafia.

## Proposta (não aplicada)
1. `categoriaCanal`: comparar pelo começo do texto (prefixo), não igualdade; `activecampaign` → E-mail; `{{site_source_name}}` → Meta Ads.
2. Pedido com id de anúncio no utm_content (extrairIdMeta, que já existe) → "Meta Ads (pago)", seja ig ou fb.
3. WhatsApp → "Grupos" e "WhatsApp API" separados (reaproveitar `canalAutomacao`).
4. Google: decidir com o Otávio como marcar Google Ads.
5. Padrão Botanika (indicadores, ordem, formato): falta comparar com o Botanika Dashboard (3db7c3ad-…) — aguardando ok explícito do Pedro para ler (só leitura).

Mexer na função muda o dash de produção: só com ok, testando antes os números de novembro (antes × depois por canal; o total não pode mudar).

## 30/11 ~16h25 · APLICADO (ok do Pedro)
- Lido o Botanika Dashboard (só leitura, ok do Pedro): `src/lib/shopify-utils.ts` → classifySource com 7 canais (Meta, Google, Orgânico, Direto, WhatsApp, E-mail, Outros); pago = id 120… no medium/campaign.
- `dashboard-api` v60 → **v61** (Management API, token do Pedro salvo no ambiente). Nova `canalPadrao()` = classifySource da Botanika + extras VF (Equipe de Vendas, Área de Membros, sufixo jLj6…, {{site_source_name}}, ActiveCampaign, medium grupos/api sem source). Só o "Por canal" de Vendas usa; Social/Atendimento/Automações seguem com categoriaCanal.
- Teste: 31 combinações reais de novembro, 0 falhas. Código publicado = `dashboard-api/depois/index.ts` (md5 943cc106…). Voltar: publicar `dashboard-api/antes/index.ts` (md5 317d80ae…).
- Falta: ver a função rodando (Pedro abre a aba Vendas; conferir logs da v61) e a parte "mesmos indicadores/ordem" da Botanika.

## 30/11 · v61 no ar e rodando (logs: boot ok, 2 chamadas 200 às 19:30Z)

## Comparação com o Botanika Dashboard (só leitura)
Menu Botanika: Vendas · KPIs · Setores (Tráfego, Influenciadores, Atendimento, Social Media, Automações) · Metas (por setor) · Estoque · Cupons · Admin (COGS, Usuários).
Menu VermeFree: Vendas · Placar · Metas · Estoque · Cupons · Setores (Tráfego, Influenciadores, Atendimento, Automações, Social Media) · Admin (COGS, Usuários, Sync).

| Bloco | Botanika | VermeFree | Falta na VF |
|---|---|---|---|
| Vendas · meta | Meta do mês, Realizado, Gap, Projeção de fechamento; Faturamento hoje, Meta de hoje, Falta hoje | — (meta só na página Metas) | bloco de meta no topo de Vendas |
| Vendas · resultado | Faturamento, Pedidos, Ticket, Lucro bruto (COGS) | Total, Faturamento, Pedidos totais/pagos, Ticket, Lucro bruto "—", Recompra, % cliente novo, Sessões, Conversão | Lucro bruto (COGS já existe no Admin) |
| Vendas · reembolso | Reembolso total, Taxa, Pedidos reembolsados; status Aprovados/Pendentes/Reembolsados | zerado (compra_aprovada não tem reembolso) | fonte de reembolso (Shopify) |
| Vendas · tráfego | Investimento, Conversões (Meta), ROAS Meta, ROAS Real, CPA | só na aba Tráfego | resumo de tráfego em Vendas |
| Vendas · canais | Meta, Google, Orgânico, Direto, WhatsApp, E-mail, Outros, Não atribuído + Cupons de influencer | ✅ mesmos canais desde a v61 (+ Equipe de Vendas, Área de Membros) | "Não atribuído" |
| KPIs (funil) | Sessões, Adição ao carrinho, Checkout concluído, Conversão, Ticket | Sessões e Conversão dentro de Vendas | página KPIs com funil |
| Tráfego | Investimento, Conversões (Meta), ROAS Meta, ROAS Real, CPA, Faturamento atribuído | Investimento, ROAS Real, CPA, Faturamento atribuído | Conversões (Meta), ROAS Meta |
| Metas | por setor: Meta do mês, Realizado, Gap, Meta diária | meta ativa geral: Progresso, Pedidos | metas por setor |
| Ordem dos setores | … Social Media, Automações | … Automações, Social Media | trocar a ordem |
| Placar semanal | — | ✅ (só VF) | manter |

## 30/11 · Etapa 1 no Lovable (rascunho, NÃO publicado)
Rascunho drft_01m8pzt11bf3f8yhet115aycz1 (commit 692cd635, 5,1 créditos). Prévia: https://id-preview-1--675e7bc9-5e87-4bc8-b2cb-50569f129d75.lovable.app
- Vendas: bloco "Meta do mês" no topo (fetchMetas + fetchVendasPorPlataforma do mês e de hoje), "Tráfego (Meta Ads)" (fetchCampanhas), Lucro bruto com COGS (fetchCogs) — fica "—" porque nenhum produto tem custo no Admin.
- Setores › Tráfego: + Conversões (Meta) e ROAS Meta. Social Media antes de Automações (menu e abas).
- Pendências: CPA da aba (≈R$ 1.017) ≠ CPA real do total (≈R$ 1.173) em nov; "Meta do mês" antigo (M1/M2/M3) repetido mais abaixo; dia em UTC (vira 21h de Brasília); cadastrar COGS.
- Publicar = aceitar o rascunho (só com ok do Pedro, depois de ver a prévia).
- Ajustes 1 e 2 no rascunho (commit 822a640f, 1,6 crédito): seção antiga "Meta do mês" (M1/M2/M3) removida + link "Gerenciar metas"; datas no fuso America/Sao_Paulo. Conferido pelo agente do Lovable logado na prévia (um único "Meta do mês", sem M1/M2/M3, "Dia 30 de 30"). Falta: ok do Pedro para publicar (aceitar o rascunho).
- 30/11 ~17h15: rascunho aceito (main 822a640f) e publicado em https://vermfree-analytics.lovable.app (ok do Pedro). Entrega registrada no Alliance para o Vitor validar (del-1796069670487-9d8f4ad9); tarefa segue aberta (etapa 2 + validação).

## 01/12 · Etapa 2 (ok do Pedro: seguir sem esperar o Vitor; metas em branco)
- Reembolsos: **já existiam** na aba Vendas (bloco Shopify: total, taxa, Δ vs anterior, pedidos reembolsados, via `shopify_orders`, sync em dia). O "zerado" do diagnóstico era o bloco antigo de `compra_aprovada`.
- App Shopify do dash ("Dash VermeFree - v1"): read_all_orders, read_orders, read_reports → funil liberado.
- `dashboard-api` **v62** (Management API): + `fetchFunil(p)` (ShopifyQL sessions: sessões, carrinho, checkout, compra, conversão, período anterior, série diária, ticket) e `fetchMetasSetores()` (metas com `setor` que cobrem o mês; realizado = `receitaPorSetor`, mesma atribuição do Placar; gap, projeção, meta diária; sem meta = null). Só acrescenta actions, nada existente mudou. Código: `dashboard-api/etapa2/index.ts`. Voltar: publicar `depois/index.ts` (v61).
- Conferência ShopifyQL nov/2026: 26.342 sessões · 1.976 carrinho · 1.458 checkout · 637 compras · 2,42%.
- Tabela `metas`: nenhuma meta ativa (só 1 teste arquivada) → todos os setores "—" até o Vitor cadastrar.
- Lovable: rascunho `drft_01m8s1g10bffc9e586gwbwbpy4` (página /kpis + "Metas por setor" + select de setor no formulário). Publicar só com ok do Pedro.
- 01/12 ~15h: rascunho pronto (commit dce3e360, 5,3 créditos). Prévia: https://id-preview-2--675e7bc9-5e87-4bc8-b2cb-50569f129d75.lovable.app/kpis?from=2026-11-01&to=2026-11-30 · conferido pelo agente: 26.342 / 1.976 / 1.458 / 637 / 2,4% / ticket R$ 508,07; Metas por setor com 5 setores "—" e "Definir meta" preenchendo setor + 01/12–31/12. v62 rodando (boot ok, chamadas 200). Pendências: variação dos cards com ponto (30.0%) em todo o dash (componente compartilhado); publicar com ok do Pedro.
- 01/12 ~16h50: pedido do Pedro (print do dash Botanika): vírgula nas porcentagens em todo o dash + seção "Meta do mês" com M1/M2/M3 abaixo de "Faturamento por dia" (barra realizado × meta com faixa da projeção, falta, projeção, "Acompanhamento semanal"). Commit fb5dfbf0 (4,4 créditos). Sem metas cadastradas: mostra "Meta N não definida" + realizado do mês e projeção. ROAS e un/dia seguem com ponto (não são %).
- 01/12 ~16h55: rascunho aceito (main fb5dfbf0) e publicado em https://vermfree-analytics.lovable.app (ok do Pedro). Entrega etapa 2 registrada no Alliance para o Vitor (del-1796144153275-8e612781). Tarefa segue aberta até a validação. Pendências do Vitor: cadastrar metas (geral + setores) e COGS.
