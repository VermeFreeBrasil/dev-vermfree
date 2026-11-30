# Relatório de passagem · novembro → dezembro · VermeFree

Escrito em 30/11/2026 (Free Monday, ~10h), no fim do chat de novembro do Pedro Lage (Marketing/CRO).
Ordem de leitura do chat novo: **este arquivo → `00-BRIEFING.md` → diário de 30/11** (`novembro-pedro/diario/2026-11-30.md`).

---

## 1. Resumo em 5 linhas

1. Novembro fecha em torno de **R$ 304 mil (42% da meta de R$ 721,5 mil)** até a manhã de 30/11, com 613 pedidos e ticket de R$ 503.
2. A conversão foi boa quando o site estava aberto (3% a 5,6% na Black). **O problema foi tráfego**: Instagram suspenso desde o começo do mês e site fechado de 01 a 11/11.
3. As ofertas foram para o ar como nas fichas. Houve duas mudanças de última hora (o "compre 4 leve 5" saiu em 24/11) e duas falhas de publicação de tema (VF 27/11 e FM 30/11).
4. Ficaram abertos: a volta ao site normal em 01/12, a decisão do Vitor sobre os descontos de kit, os cupons de influenciadora voltando a 5%, o sorteio de 02/12, os alertas de segurança e Anvisa, e o token do Drive.
5. A partir de 27/11 o escopo do Pedro com o Claude passou a incluir **site e CRO** (tráfego é do Otávio). Já existe um plano de CRO pronto (seção 6).

---

## 2. Resultados de novembro (Shopify)

| Campanha | Período | Faturamento | Meta (ficha) | % |
|---|---|---|---|---|
| 11/11 (Dia D) | 11/11 | R$ 168,8 mil | R$ 404,0 mil | 42% |
| Verme November | 12–19/11 | R$ 51,4 mil | R$ 72,1 mil | 71% |
| Verme Week | 20–26/11 | R$ 50,9 mil | R$ 72,1 mil | 71% |
| Verme Friday | 27–28/11 | R$ 30,2 mil (72 pedidos) | R$ 122,7 mil | 25% |
| Free Monday | 30/11 | R$ 2,4 mil até 09h30 (fechar no diário) | R$ 50,5 mil | — |
| **Mês** | 01–30/11 | **R$ 303,6 mil · 613 pedidos** | **R$ 721,5 mil** | **42%** |

Último fim de semana:

| Dia | Pedidos | Faturamento | Sessões | Conversão |
|---|---|---|---|---|
| Sex 27/11 (VF) | 35 | R$ 14,7 mil | 1.172 | 3,0% |
| Sáb 28/11 (VF) | 37 | R$ 15,4 mil | 658 | 5,6% |
| Dom 29/11 (site fechado) | 0 | R$ 0 | 297 | — |
| Seg 30/11 até 09h30 (FM) | 5 | R$ 2,4 mil | 188 | 2,7% |

Leitura: quem chega ao site compra. Falta volume de visitas (544 a 1.400 sessões por dia). Recompra de 16%. Os descontos somaram R$ 79 mil no mês.

---

## 3. O que aconteceu de errado na Black (e o que aprender)

| Quando | O que houve | Causa | Lição para dezembro |
|---|---|---|---|
| 24/11 | "Compre 4 leve 5" saiu da Verme Friday a 3 dias da abertura | Decisão de oferta | Varrer tudo de uma vez: descontos, tema inteiro, vídeos, estáticos, copy do Otávio |
| 27/11 madrugada | Noite VIP da VF quase sem vendas | O link do grupo não tinha `acesso=vip`. A trava passou a aceitar também `utm_content=grupo_vip_1111` | Testar **o link exato que a Sarah vai disparar**, não só o link de teste |
| 27/11 | O tema da VF deixou a opção de 5 unidades como padrão e a página pulava ao carregar (CLS 1,0) | Edição sem conferência no celular | Duplicar o tema, corrigir a cópia e pedir ao Pedro para publicar. CLS caiu para 0,04 |
| 29/11 (domingo) | Site fechado o dia todo; o Pedro esperava site aberto | **Planejamento contraditório no Alliance.** A tarefa "Free Monday — Fechar o site" (29/11 00h → 30/11 07h) foi **arquivada pelo Vitor em 19/11, sem motivo**. A tarefa-mãe da VF dizia "site de volta ao normal até DOM 29/11 12h". O tema tinha sido montado em 16/11 com a trava e o arquivamento não foi percebido | **Toda semana, conferir no Alliance as tarefas arquivadas e mudadas da campanha** (`historico_tarefa`/`busca_global`). Quando duas tarefas se contradizem, levar ao Pedro **antes** de agendar. A pergunta ao Vitor (arquivou para cancelar ou para limpar?) ainda está em aberto |
| 30/11 00h | O Supreme publicou o ★ PADRÃO em vez de manter o Free Monday; site aberto sem a campanha até 09h21 | Agendamento do Supreme (só o Pedro mexe). O Claude não consegue publicar tema MAIN (`themePublish` é bloqueado) | Na véspera, conferir no Supreme **a lista inteira** de agendamentos. Na virada, conferir em até 5 minutos e mandar push. O plano B é o Pedro publicar pelo celular |
| 29/11 | O ambiente reiniciou e apagou a pasta temporária: token do Drive, scripts e Playwright sem `NODE_PATH` | Ambiente efêmero | Guardar os scripts reutilizáveis no repositório (sem segredos). Rodar o Playwright com `NODE_PATH=$(npm root -g)` |
| 30/11 | Teste no navegador bloqueado pelo anti-bot da loja (Cloudflare) | Muitas requisições seguidas | Poucas páginas por teste, com intervalo. Para preço e desconto, usar os pedidos reais no admin |

---

## 4. Estado da loja em 30/11 (antes da virada)

- **Tema no ar:** "4 · Free Monday" (id 169093464283), publicado pelo Pedro às 09h21.
- **Agendado no Supreme para 01/12 00h:** "★ PADRÃO · site normal" (id 169143533787). **Conferir às 00h05.**
- **Descontos do Free Monday:**
  - 10% com 1 unidade, 12% com 3 ou mais, 15% com 5 ou mais.
  - Frete grátis a partir de R$ 299.
  - Todos terminam sozinhos em 01/12 02:59:59Z (23h59 de 30/11).
  - O brinde de 1 kit adulto acima de R$ 1.000 é um Flow com a tag `brinde-fm-kit-adulto`. **Conferir em 01/12 os pedidos de 30/11 acima de R$ 1.000.**
- **Seguem ativos depois de 01/12:**
  - Frete grátis acima de R$ 399.
  - Order bump do Óleo de Alho com 15%.
  - VERMEFREE10, o cupom da pesquisa, até 13/12.
  - Cupons de avaliação (5% e 10%).
  - FRETEFREE, o cupom da Poly.
  - Cupons de influenciadora, hoje em 2%.
- **12 cupons pausados voltam sozinhos em 01/12 00h.** A lista está em `novembro-pedro/shopify/volta-0112/lista.md`.
- **Estoque:** negativo na Shopify em todos os produtos, porque a venda sem estoque está ligada. O Óleo de Alho está indisponível no site.

---

## 5. Pendências que passam para dezembro

| Quando | O quê | Quem decide/faz | Onde |
|---|---|---|---|
| 01/12 00h05 | Conferir o ★ PADRÃO no ar, os 12 cupons de volta e os descontos do FM expirados | Claude confere; o Pedro publica se o Supreme falhar | `novembro-pedro/shopify/volta-0112/lista.md` |
| 01/12 00h05 | 29 cupons de influenciadora voltam de 2% para 5%. A porcentagem não agenda: fazer na mão, **com ok do Pedro** | Pedro dá o ok, Claude aplica | mesmo arquivo |
| 01/12 | Os descontos automáticos de kit (5/10/15/20%) voltam? O ★ PADRÃO mostra "5% na 1ª compra" e preço com 10%, o que só é verdade se voltarem | **Vitor** (P46/P49) | `novembro-pedro/04-decisoes-e-pendencias.md` |
| 01/12 manhã | Pedidos do FM acima de R$ 1.000 com a tag do brinde | Claude confere, só leitura | `novembro-pedro/shopify/oferta-free-monday/brinde-kit-adulto.md` |
| 01/12 | Perguntar ao Vitor se o arquivamento da tarefa de fechar o site em 19/11 foi para cancelar o fechamento ou só para limpar a lista | Pedro | diário de 30/11 |
| 02/12 18h | Sorteio da Verme Friday (300 primeiros pedidos pagos de 27–28/11) e fechar as 2 tarefas do sorteio no Alliance (a mãe só fecha depois da filha). **A autorização do Vitor ainda está pendente** | Pedro / Vitor | `novembro-pedro/shopify/sorteio-verme-friday/como-sortear.md` |
| 1ª semana | Mandar ao grupo o PDF do plano de site e CRO | Pedro | `novembro-pedro/resultados/VermeFree - plano site e CRO (Pedro).pdf` |
| No privado | **Segurança:** a tabela `app_config` do Supabase do app guarda chaves da Shopify, o token da CAPI e senhas em texto puro | Pedro com o dono do app | `novembro-pedro/resultados/diagnostico-2911.md` |
| No privado | **Anvisa:** o teste infantil usa a palavra "diagnóstico" | Pedro | mesmo arquivo |
| Operação | 6 pedidos pagos há mais de 1 mês e sem envio (#2383, #3534, #3665, #3750, #3890, #3977). Conferir no Bling se foram enviados e só não foram marcados | Pedro → logística | mesmo arquivo |
| Ambiente | Pôr de volta o `DRIVE_UPLOAD_TOKEN` (perdido no reinício de 29/11) **como variável de ambiente**, nunca no chat | Pedro | skill `subir-no-drive` |

---

## 6. Site e CRO: o que já existe para dezembro

O Pedro deixou claro em 27/11: **"pensa somente no site, CRO… tráfego tá com o Otávio"**. Ele cobrou profundidade e disse que as primeiras ideias foram "muito genéricas". O padrão que ele aprovou é ideia baseada na voz do cliente, em auditoria real de UX e em dados, não em listas de boas práticas.

Material pronto em `novembro-pedro/resultados/`:
- `plano-site-cro-2711.md` e o PDF "plano site e CRO" (2 páginas, para o grupo)
- `ideias-setor.html` e o PDF "ideias site e CRO"
- `analise-geral-vermefree-2711.md`, `ativos-e-ideias-2711.md` e `diagnostico-2911.md`

Ponto que o Pedro corrigiu: na **lua nova o cliente já tem que estar com o protocolo em mãos**. A venda acontece antes da lua, nunca "compre na lua nova". Ele também lembrou que o app que funciona como calendário da lua é um ativo a explorar.

---

## 7. Onde está cada coisa

| O quê | Caminho |
|---|---|
| Briefing completo (regras, rotina, receitas, quem é quem) | `dezembro-vermefree/00-BRIEFING.md` |
| Diário dia a dia de novembro | `novembro-pedro/diario/` |
| Status, decisões e pendências | `novembro-pedro/03-status.md`, `04-decisoes-e-pendencias.md` |
| Temas e o que cada um faz | `novembro-pedro/shopify/TEMAS.md` |
| Ajustes de tema com antes/depois e md5 | `novembro-pedro/shopify/ajuste-*/` |
| Criativos (geradores, cópias, provas) | `novembro-pedro/criativos/` |
| Ferramentas de vídeo | `novembro-pedro/ferramentas/video/` |
| Fichas e tarefas do Alliance (cópia de outubro) | `novembro-pedro/fontes/` (a versão viva está no Alliance) |

---

## 8. Mensagem pronta para abrir o chat de dezembro

> Bom dia! Você é o assistente da VermeFree para dezembro/2026. Antes de qualquer coisa, leia inteiros, nesta ordem: `dezembro-vermefree/01-RELATORIO-NOVEMBRO.md`, `dezembro-vermefree/00-BRIEFING.md` e `novembro-pedro/diario/2026-11-30.md`. Siga as regras do briefing desde já: só VermeFree, nada executado sem o meu ok, nada de inventar fora da ficha. Meu foco agora é site e CRO (tráfego é com o Otávio). Depois de ler, me responda com: (1) um resumo de 5 linhas do que entendeu, (2) as pendências de 01 e 02/12 em ordem e (3) o que você precisa de mim para começar (acessos, token do Drive, planejamento de dezembro no Alliance).
