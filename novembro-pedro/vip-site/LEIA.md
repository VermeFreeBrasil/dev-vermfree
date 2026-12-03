# LP de captura do Grupo VIP 11/11 — vip.vermefree.com.br

- Hospedagem: Vercel, equipe VermeFreeBrasil, projeto `vip-vermefree` (prj_QNLKXGb8fZj4p2sZ4LJJLA2Rjses), deploy de 30/10 (dpl_38Ncq4gw4Qs1yhvsj33WUHCYBv9c). Arquivo único: `index.html` (esta pasta).
- Domínio `vip.vermefree.com.br` NO AR desde 30/10 ~14h (CNAME vip → cname.vercel-dns.com na Cloudflare, nuvem cinza). HTTPS ok.
- Os links *.vercel.app pedem login da Vercel (proteção padrão); o domínio próprio fica público.
- Mídias: todas nos Arquivos da Shopify (cdn vermefree.com.br), incluindo os prints vf-depoimento-04..07 (copiados em 30/10).
- Rastreio: Meta (2239781696850189, 867430254699991) PageView + Lead no clique; Google Ads AW-18193701893 e GA4 G-W0NZM1LHSN (page_view + generate_lead no clique); Utmify (pixel + UTMs). Rótulo de conversão do Google Ads: variável ADS_LABEL (vazia até receber).
- Botões: https://sndflw.com/i/vermefree11-11 · contagem até 11/11 00h.
- Para atualizar: editar index.html e fazer novo deploy no mesmo projeto (target production).

## Pop-up de cadastro (30/10)
- Os botões abrem um pop-up com nome, e-mail e WhatsApp (máscara BR). No envio: Lead (Meta), generate_lead (GA4), POST /api/lead e redireciona ao grupo (no máx. 2,5 s de espera).
- `api/lead.js` (função da Vercel) cria/atualiza o contato no ActiveCampaign com a tag `grupo-vip-1111` (id 60) e o telefone +55.
- Variáveis na Vercel: AC_TAG_ID=60 (configurada); **AC_API_URL e AC_API_KEY: o Pedro adiciona** (Settings → Environment Variables, Production) e depois é preciso um novo deploy para valerem. AC_LIST_ID opcional.
- Enquanto a chave não existir, cada cadastro fica registrado no log da Vercel com o prefixo LEAD_SEM_AC (Logs do projeto), para importar depois.
- Deploy atual: dpl_C4t9i2aNLoCFMSe9j4oDh46XWmq7.

## Lead no clique (01/11, pedido do Otávio)
- Diagnóstico do Otávio: desde 30/10, milhares de PageView e só 1 Lead; a campanha [Leads] otimiza para Lead e ficou sem sinal (pausada).
- Causa: o Lead só disparava no envio do pop-up, e quase ninguém envia.
- Agora: clique em "Quero entrar no Grupo VIP" → `trackSingle` Lead só no pixel VermeFree 2239781696850189 (uma vez por visita) e abre o pop-up; envio do pop-up → `trackSingle` CompleteRegistration (mesmo pixel). O pixel 867430254699991 (100 Verme) só recebe PageView.
- Deploy: dpl_9BK7qeZxL92z7cR8XQwvtXpx7Bsf (01/11). Testado localmente: Lead sai 1 vez no clique.

## Leads no ActiveCampaign via n8n (01/11)
- Lista no AC: "Grupo VIP 11/11 · VermeFree 2026" (id 15) + tag grupo-vip-1111 (id 60).
- Sem AC_API_URL/AC_API_KEY na Vercel, `api/lead.js` manda cada cadastro para o fluxo do n8n "VF · Lead LP VIP 11/11 → ActiveCampaign" (https://n8n.vermefree.com.br/workflow/eafD9osIZ1zWlqcc, webhook /webhook/vf-vip-1111-lead, credencial "ActiveCampaign - VermeFree"), que cria/atualiza o contato, põe na lista 15 e na tag 60. Se o n8n falhar, o log da Vercel mostra LEAD_ERRO_N8N (retenção de só 1 hora no plano Hobby).
- Deploy: dpl_7FYrmHCtzteG63BWT2N4GZrG4fRU. Leads recuperados à mão em 01/11: 3 (vindos do disparo dos grupos antigos das 10h). Cadastros de 30/10 até 01/11 ~11h40 se perderam (log expirado).

## Correção do Lead (02/11)
- Diagnóstico pelo Meta (dataset 2239781696850189): 0 Lead desde o deploy de 01/11, com ~11 cadastros no mesmo período. PageView e ViewContent chegam (o ViewContent vem da Utmify). O único Lead do período (31/10) foi com fbq('track'); o fbq('trackSingle') não chegava, provavelmente porque o fbq da página é compartilhado com o pixel da Utmify.
- Agora o Lead (clique) e o CompleteRegistration (envio) vão por chamada direta ao Meta (https://www.facebook.com/tr?id=2239781696850189&ev=...), só para o pixel VermeFree, com _fbp/_fbc, eid único e test_event_code quando vier na URL.
- Deploy dpl_9LXFtX9AqyfWTyVjXPoHEokhgZ27. Testado localmente: 1 Lead no clique, 1 CompleteRegistration no envio.

## Copy nova com o site fechado (02/11, aprovada pelo Pedro, título B)
- Faixa "🔒 Site fechado · reabre 11/11 · Grupo VIP entra às 00h"; aviso para quem vem do site ("Você tentou entrar no site da VermeFree..."), detectado pelo referrer vermefree.com.br.
- Título: "O site está fechado. A maior oferta da história da VermeFree só aparece primeiro para quem está no grupo." Bloco "O que a gente pode contar" com 3 pistas; botões "Quero saber primeiro"; pop-up "Para onde mandamos o link da meia-noite?"; fechamento "Às 7h, o site abre para todo mundo. Às 00h, para você."
- Deploy dpl_7576KNHJvH4m8ZYLy7mUTkKKod19. Prints em vip-site/prints/lp-copy-02-11-*.

## Lead, 3ª tentativa (02/11 ~14h)
- O Meta ainda mostrava 0 Lead depois da chamada direta (PageView e ViewContent chegando; ~10 cadastros no AC no período). O único Lead do período (31/10) saiu por fbq('track','Lead').
- Agora o Lead e o CompleteRegistration saem por fbq('track', ev, {...}, {eventID}) + a chamada direta com o mesmo eid (o Meta deduplica). Efeito colateral aceito: o evento pode cair também no pixel 100 Verme (só público).
- Deploy dpl_A7mWt6bUw8yhPGZQE1v99pvSU1MJ. Conferir no Meta (stats do dataset 2239781696850189) na hora seguinte.

## Rastreio completo: navegador + servidor (02/11 ~14h30)
- Baseado no plano trazido pelo Pedro (de outra conversa). Página: cookie _fbc a partir do fbclid; EID_LEAD/EID_CR gerados no carregamento; px(ev, eid) por fbq('track') + chamada direta, com fbp/fbc; LEAD_NO = 'clique' (padrão atual, pedido do Otávio) ou 'envio' (uma linha). O formulário manda fbp, fbc, eid_lead, eid_cr e test_event_code ao /api/lead.
- /api/lead: enviarMeta() manda Lead + CompleteRegistration à API de Conversões (graph v21.0, pixel 2239781696850189) com em/ph/fn/ln/país/external_id criptografados, IP, navegador, fbp, fbc e o mesmo event_id. Só liga com META_CAPI_TOKEN na Vercel (variável secreta). Erros no log como META_CAPI.
- Correção da premissa do plano: o volume real é ~15–20 cadastros/dia (lista do AC com ~40 desde 31/10), não 300.
- Deploy dpl_BfYmx9crRkErzVVE9DRf8W4ufPGb. Testado localmente: eventos no clique/envio com fbc; payload da API de Conversões montado certo com token simulado.

## Página de obrigado depois do envio (02/11 ~16h45)
- Pedido do Pedro/Otávio: depois do envio do formulário, a pessoa vai para https://vermefree.com.br/pages/obrigado?vf_trava=off (a trava do site libera com vf_trava=off). Essa página marca o lead e redireciona sozinha para o grupo (sndflw.com/i/vermefree11-11), conferido com navegador.
- Mudou só a variável GRUPO no index.html. Lead e CompleteRegistration (navegador + API de Conversões) e o envio ao AC/n8n continuam no envio, antes do redirecionamento (espera até 2,5 s).
- Deploy dpl_FdY1SjEoMgWHhiJk4vs89VAbTsSn (READY, no ar em vip.vermefree.com.br; conferido no HTML publicado).

## Ajuste para 11/11 00h–07h e depois das 07h (05/11, ok do Pedro)
- Das 00h às 07h do dia 11 a página troca sozinha o texto: "o 11.11 já começou no grupo · site abre às 7h", título "A oferta já começou...", contagem até as 07h, botão "Entrar no grupo e comprar agora" e o aviso de quem veio do site.
- A partir de 11/11 07h, a LP manda o visitante para https://vermefree.com.br/ mantendo os UTMs. Prévia sem o redirecionamento: ?vf_lp=on.
- Antes do dia 11 nada muda para o visitante. Rastreio, formulário e /api/lead continuam iguais (o /api/lead foi conferido: responde 405 a GET, como esperado).
- Deploy dpl_4tcft1smaSDtz9gu2y7wh5U5qCkq (READY, alias vip.vermefree.com.br).

## Live Dr. William (dezembro, 03/12) · página em /live
- `live/index.html` (03/12 refeita na estrutura da LP d’A Nova Saúde, com o verde escuro dos temas de novembro #07140e/#0c2219 e Caprasimo; modal e rastreio da LP do Grupo VIP) + `live/drw-bio.jpg` (DSC_0243, P&B) + `live/drw-foto.jpg` (foto DSC_0227 da pasta do Dr. William, Drive 1joK2Y8GHSFE1KRE-GyJ6TkRn5UUUdXi2) + `api/lead-live.js` (cópia de lead.js; manda ao webhook do n8n da live N8N_LIVE_URL, padrão /webhook/vf-live-drwilliam-lead, a criar; Sarah liga ao CRM com a tag webinario_drwilliam_1012).
- Contagem até qui 10/12 20h30; depois mostra "ao vivo agora"; depois de 12/12 23h59 manda para o site (prévia ?vf_lp=on).
- Pendências: link do grupo (variável GRUPO, hoje vermefree.com.br), tema da live (h1 data-vv-tema, provisório), webhook/CRM (Sarah). Ainda NÃO publicado.
- Tarefa Alliance: mcp-1796243289938-11-df4a3 (sex 04/12 10h).
