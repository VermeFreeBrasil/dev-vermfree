# #14 · Página Kids "remédio de verme infantil" · conferência 30/11

Página-alvo: /products/antiparasitario-infantil-natural-vermefree-kids-5-a-9-anos (prévia ★ PADRÃO 169143533787).

## Já está pronto (feito em 04/11, conferido hoje)
- Título no Google e meta descrição com a palavra-chave (cadastro do produto).
- H1 "VermeFree Kids 5 a 9 anos: cuidado natural para verme em criança" (metafield custom.seo_h1).
- Seção "Procurando remédio de verme infantil? Conheça o caminho natural." no ★ PADRÃO.
- FAQPage com 15 perguntas + Product nos dados estruturados.
- Links internos: a página aponta para 2 artigos; 7 artigos publicados apontam para ela (04/11).
- Alt das 7 fotos do produto.
- Varredura de risco: "cura" só aparece em "curadoria"; "farmácia" só na razão social do rodapé.

## Falta (proposta, aguardando ok)
A. Fotos compartilhadas entre Kids 2–4 e 5–9 (mesma mídia) com "5 a 9 anos" no alt; na página 2–4 fica errado:
- vf-kids-v4-01-sono (46944274645211): "Sono agitado ou coceira à noite? VermeFree Kids, alternativa natural para verme em criança"
- vf-kids-v4-05-vegetal (46944274776283): "Fórmula 100% vegetal: plantas em dose de criança no VermeFree Kids"
- vf-kids-v4-06-oferta (46944274677979): "Oferta VermeFree Kids: 2 kits com 5% OFF e 3 kits com 10% OFF"
B. 23 imagens do tema sem alt (todas as páginas de produto): embalagens vf-pv2-* (nome do produto), 10 capas de vídeo dos depoimentos, 6 rostos da curadoria (nome do profissional).

## Alerta
A foto 6 (oferta) mostra "3 kits −10% · 2 kits −5%" nas duas páginas Kids. Só vale se os descontos de kit voltarem em dezembro (P4, Vitor).

## 30/11 ~15h10 · APLICADO (ok do Pedro)
**A (cadastro, no ar na hora):** alt das 3 fotos compartilhadas trocado (fileUpdate). Antes:
- 01-sono: "Sono agitado ou coceira à noite? VermeFree Kids 5 a 9 anos, alternativa natural para verme em criança"
- 05-vegetal: "Fórmula 100% vegetal com plantas de uso tradicional em dose para crianças de 5 a 9 anos"
- 06-oferta: "Oferta VermeFree Kids 5 a 9 anos: 2 kits com 5% OFF e 3 kits com 10% OFF"

**B (★ PADRÃO):** ao abrir o código, as 23 imagens estão com alt="" de propósito: rostos da curadoria e barra fixa ficam dentro de aria-hidden; miniaturas, capas dos vídeos e embalagens do "monte o pedido" ficam dentro de botões que já têm nome ("Assistir: …", "Ver imagem …", nome do kit ao lado). Preencher repetiria a leitura no leitor de tela e não ajuda o Google. Única que estava sem descrição e sem rótulo: a foto do bloco de compra → `snippets/vf-pdp-buy-c.liquid` com alt = título do produto. md5 3c8a06bf → acc107f7 (conferido). Prévia 2–4 e 5–9 ok; único erro de JS ("Failed to fetch") é o mesmo no tema no ar.
