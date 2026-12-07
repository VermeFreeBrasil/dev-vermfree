# Testar as informações de compra do Protocolo (tarefa 8083c, sex 04/12 18h; mãe f1a77)
## Faixa normal de "adicionar ao carrinho" (sessões que entram pela PDP do Adulto)
Fonte: Shopify (sessions, landing_page_path = /products/protocolo-desparasitacao-adulto-vermefree), por semana, 31/08 a 02/12.
Semanas SEM campanha (31/08 a 12/10 e 30/11): 2,8% · 3,6% · 8,0% · 6,2% · 6,7% · 3,9% · 4,3% · 4,8% → **faixa normal 2,8% a 8,0% por semana, mediana ~4,5%** (bate com os 4,6% citados na tarefa).
Semanas de campanha (fora da faixa): 19/10 3,5% · 26/10 4,0% · 02/11 2,0% (site fechado) · 09/11 13,2% (11/11) · 16/11 5,7% · 23/11 7,2% (Black).
Leitura: a variação normal semana a semana é grande (≈3 a 8 pontos); um teste precisa de várias semanas ou de mais tráfego para separar efeito de ruído.
## Versão B (bloco "Antes de comprar", logo abaixo do preço)
Para quem é (a partir de 10 anos, 1 kit por pessoa, 30 dias, contraindicações) · Pagamento (3x sem juros ou Pix) · Entrega (até 3 dias úteis, prazo pelo CEP, frete grátis acima de R$ 399) · Garantia 7 dias · Dúvidas (WhatsApp humano, até 4h úteis). Tudo tirado de textos que já estão na PDP. Mock: `bloco-mock.html`, prévia `bloco-prev.jpg`.
Pendente: regra de parcelas (decisão da tarefa f643d) e o código de A/B (tarefa 953c2). Não sobe durante o Dia D (12–13/12).

## 07/12 · montado no ★ PADRÃO (169143533787), desligado
- 3x sem juros publicado em 07/12 (f643d marcada feita).
- `snippets/vf-antes-de-comprar.liquid`: bloco abaixo do botão COMPRAR AGORA (render dentro de `vf-pdp-buy-c`), só Adulto, Kids 2–4 e Kids 5–9. Sem preço no texto ("3x sem juros no cartão, ou à vista no Pix").
- Liga/desliga na seção vf-pdp-main de cada template de produto: **Bloco Antes de comprar** = Desligado (padrão) · Teste A/B 50/50 · Todos veem. Frete grátis mínimo configurável (padrão 399).
- Prévia sem ligar o teste: `?vf_info=b` na URL do produto (e `?vf_info=a` para a versão atual).
- Grupo A/B guardado no navegador (localStorage `vf_ab_info`), enviado como atributo do carrinho `_vf_ab_info` (aparece nos pedidos) e como evento `vf_ab_info` (Shopify.analytics.publish e dataLayer).
- Medição de "adicionar ao carrinho" por grupo: pedidos já saem com o grupo; para sessões por grupo falta um pixel personalizado ouvindo `vf_ab_info` (propor ao Pedro).
- Regra da tarefa: teste não roda em campanha. Antecipação do Dia D começa 08/12 → ligar só depois da Lua Nova/Natal, ou no intervalo que o Pedro decidir na rotina de segunda (9ddf3).
- 07/12: parcela 3x arredondada igual no site todo (antes a barra fixa mostrava 115,66 e o card 115,67): `divided_by: 3` → `plus: 1 | divided_by: 3` e `Math.floor(x/3)` → `Math.round(x/3)`. Commit Shopify eeaeacf9, **aguardando publicação** junto com o bloco (desligado).
- Conferido na prévia (?vf_info=b): Adulto e Kids 5–9 ok. Prévia: `bloco-no-site.jpg`.
- 07/12 ~10h30: **publicado** no ★ PADRÃO (bloco desligado + centavo). Pedro: ligar o A/B **depois do Natal** (lembrete agendado para 27/12 09h, trig_01AhYTGMoTRrrkmLxVLgHkQ4).
- ⚠️ Os temas que entram depois foram duplicados do ★ PADRÃO em 01–02/12, antes da correção: a cópia que volta em 14/12, 22/12 e 26/12 (169687220443) ainda tem "10x de" em 12 arquivos e não tem o bloco. Dia D (169686139099), Lua Nova (169733456091) e Natal (169742696667) provavelmente também. Levar 3x + centavo (+ bloco desligado na cópia) para os 4, com ok do Pedro.
- 07/12 (ok do Pedro): 3x sem juros + parcela arredondada levados aos 4 temas que entram depois. Commits Shopify: cópia que volta 14/12, 22/12 e 26/12 (169687220443) 268cda20 **com o bloco desligado** · Dia D (169686139099) 63d04c67 · Lua Nova (169733456091) 66abde7f · Natal (169742696667) d699cdb3. Nenhum "10x de" sobrou (só um comentário de código). Prévia do Dia D conferida: "R$ 305,36 ou 3x de R$ 101,79 sem juros".
