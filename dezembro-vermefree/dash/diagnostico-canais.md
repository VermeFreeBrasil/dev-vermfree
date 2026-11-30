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
