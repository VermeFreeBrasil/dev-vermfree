# Tabela de dose por idade · VermeFree · para validar com a Sintonia (tarefa 091d0)

Rascunho de 15/12/2026. Montado a partir do que o site mostra hoje (páginas do Adulto, Kids 2–4, Kids 5–9, Kit Família e Óleo de Alho).
Os rótulos no Drive ("VERME FREE - PROPOSTA DE RÓTULO (2).pdf" e "VERME FREE KIDS - PROPOSTA DE RÓTULO.png") só têm a frente da embalagem, sem modo de usar. **Pedido à Sintonia: conferir cada linha contra o rótulo/modo de usar oficial e corrigir o que não bater.**

## 1. Protocolo VermeFree Adulto (a partir de 10 anos · 30 dias em 2 fases)

| Fase | Produto | Quanto | Quantas vezes | Quando | Por quantos dias |
|---|---|---|---|---|---|
| 1 · preparação do fígado | Silimarina 200 mg | 1 cápsula | 2x ao dia | após o café da manhã e após o jantar | 15 dias (antes da Lua Nova) |
| 2 · desparasitação | Tintura 150 ml | 3 ml diluídos em um pouco de água | 3x ao dia | antes do café da manhã, do almoço e do jantar | 15 dias (a partir da Lua Nova) |
| 2 · desparasitação | Óleo de Orégano 200 mg (70% carvacrol) | 1 cápsula | 3x ao dia | antes do café, do almoço e do jantar, junto com a tintura | 15 dias |
| 2 · desparasitação | Ornitina 550 mg | 1 cápsula | 1x ao dia | meia hora antes de deitar | 15 dias |

Contraindicado (site): sensibilidade ao álcool, gestantes e lactantes; medicamento contínuo: falar com o médico.

## 2. VermeFree Kids 2 a 4 anos (2 tinturas: Preparação Hepática + Desparasitação · 30 dias, começa na Lua Nova)

| Idade | Dose de cada tintura | Quantas vezes | Como |
|---|---|---|---|
| 2 a 3 anos | 2 ml | 3x ao dia | hepática primeiro; desparasitação 15 min depois; diluir em água ou suco (site cita 50 ml) |
| 3 a 4 anos | 2,5 ml | 3x ao dia | idem |

A dose vale para **cada** tintura, não para a soma. Se a criança não aceitar 2 momentos, o site permite dar as duas juntas.

## 3. VermeFree Kids 5 a 9 anos (mesmo formato · 30 dias)

| Idade | Dose de cada tintura | Quantas vezes | Como |
|---|---|---|---|
| 5 a 6 anos | 3 ml | 3x ao dia | hepática primeiro; desparasitação 15 min depois; diluir em 50 ml de água ou suco, antes das refeições |
| 6 a 9 anos | 4 ml | 3x ao dia | idem |

Contraindicado (site, Kids): crianças com sensibilidade ao álcool; na dúvida, pediatra.

## 4. Óleo de Alho desodorizado 500 mg (30 cápsulas, "manutenção mensal")

| Quanto | Quantas vezes | Quando |
|---|---|---|
| **não informado no site** (30 cápsulas/mês sugere 1 por dia) | ? | ? |

## Pontos para a Sintonia decidir (o site hoje está ambíguo ou contraditório)

1. **Faixas que se sobrepõem.** Kids 2–4: "2 a 3 anos" e "3 a 4 anos" — criança de **3 anos** toma 2 ml ou 2,5 ml? Kids 5–9: "5 a 6" e "6 a 9" — criança de **6 anos** toma 3 ml ou 4 ml? Sugestão de escrita: "2 anos até 2 anos e 11 meses" / "3 e 4 anos"; "5 anos" / "6 a 9 anos" (confirmar).
2. **Ornitina no Kit Família.** A página do Kit Família diz "Tintura 3 ml + Óleo de Orégano 1 cápsula + Ornitina 1 cápsula, **3x/dia**". Nas páginas do Adulto e do Óleo a Ornitina é **1x ao dia**, antes de deitar. Qual vale?
3. **Água da diluição.** Adulto: "um pouco de água". Kids: "50 ml de água ou suco". Há um volume mínimo/máximo?
4. **Kids: antes das refeições?** Só a página do Kids 5–9 diz "sempre antes das refeições". Vale para 2–4 também? Há horário (ex.: café, almoço, jantar)?
5. **Intervalo de 15 minutos** entre a hepática e a desparasitação (Kids): obrigatório ou recomendado? O site diz que, se não der, pode dar junto.
6. **Óleo de Alho:** qual a dose e o horário?
7. **10 anos ou mais:** a criança de 10+ segue a dose cheia do Adulto (3 ml, 3x ao dia, com as cápsulas)?
8. **Silimarina:** "após o café e após o jantar" (página) e "manhã e noite" (resumo). Confirmar "após as refeições".

Depois da validação: atualizar as 3 páginas (tarefas de teste da tabela de dose do Protocolo, Kids 2–4 e Kids 5–9) e corrigir o texto do Kit Família.

## Versão das páginas · estrutura pronta em 17/12 (tarefas 1c8f7, edfde, 09f6d, mãe 8eaa0)

- **Onde:** tema PADRÃO (08/12) (169970335963), o que volta ao ar em 26/12. Commit 9a6b0866.
- **Snippet** `vf-dose-tabela`, renderizado no topo de `vf-pdp-como-tomar` (Adulto) e `vf-pdp-como-tomar-kids` (Kids 2–4 e 5–9). O bloco "Quanto e quando tomar" tem:
  - tabela de dose por fase (Adulto) ou por idade (Kids), com os passos das 2 tinturas;
  - "Nos primeiros dias" e "Quem não pode tomar", copiados do FAQ atual de cada produto;
  - aviso do app.
- **Desligado** (`assign modo = 'off'`). Prévia: `?vf_dose=b` na URL do produto (com `preview_theme_id=169970335963`).
- **Teste A/B:**
  - `ab` divide 50/50 e grava `_vf_ab_dose` no carrinho;
  - `all` mostra para todos;
  - ligar só depois da validação da Sintonia e no intervalo sem campanha.
- **Falta:**
  - (1) a Sintonia validar os números e os 8 pontos acima, e eu trocar no snippet;
  - (2) anotar em cada subtarefa a faixa normal de conversão e de reembolso por idade errada dos períodos sem campanha;
  - (3) corrigir o texto da Ornitina no Kit Família.
