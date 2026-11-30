# Novo "Protocolo VermeFree" (entra 01/12 00h) · tarefa mcp-1795720034427-4-23526

Fonte: Reunião de KPI 26/11 (anotações: "criar anúncio e em alguns lugares falando que é uma fórmula aprimorada e que o produto tá maior" · "colocar protocolo vermefree e não adulto"). A tarefa diz "produto ficou melhor". Lista do que mudou na fórmula (Vitor, até 27/11): **não chegou** (30/11 11h).

## Levantamento (30/11, só leitura)
- Produto: "Protocolo de Desparasitação Natural | VermeFree Adulto" (9345664614619), handle `protocolo-desparasitacao-adulto-vermefree`.
- SEO: título "Desparasitação Natural Adulto · Protocolo 30 dias | VermeFree"; descrição "…para adultos…".
- 1 alt de imagem com "kit Adulto"; 3 itens de menu "Protocolo Adulto/adulto"; Judge.me usa o nome do produto (sincroniza sozinho).
- Tema ★ PADRÃO (169143533787): ~100 ocorrências em 44 arquivos. Tipos: nome do produto ("Protocolo Adulto", rótulo "Adulto" em seletores, filtros, carrinho, cross-sell, quiz) · público/idade ("a partir de 10 anos", "2 Adultos + 2 Crianças", "Adultos e crianças") · comentários de código (não aparecem).
- Metaobjetos "Depoimento": legendas "abre o protocolo Adulto".
- Carrinho, checkout e e-mails de pedido usam o título do produto: mudam sozinhos quando o título muda.

## Proposta (aguardando ok)
Ver mensagem ao Pedro de 30/11. Handle não muda (anúncios e links continuam funcionando).

## 30/11 · tema ★ PADRÃO atualizado (ok do Pedro: "pode fazer o tema e me mandar a prévia")
- 36 arquivos (25 liquid + 10 JSON + aviso de idade) com "Adulto" → "Protocolo VermeFree" onde é o nome do produto. Ficou: idade ("a partir de 10 anos"), público ("adultos e crianças"), biologia ("parasita adulto"), handles e código. Kit Família ("2 Adultos + 2 Crianças") aguarda o Pedro.
- Home: etiqueta do hero "✨ Novo Protocolo VermeFree · fórmula aprimorada" (frase da lua saiu do hero; continua na barra do topo). PDP do protocolo: selo "✨ Novo · fórmula aprimorada" acima do título.
- `antes/` e `depois/` com md5 em `md5.txt`. Liquid conferido por md5; JSON conferido pelo conteúdo (a Shopify reformata).
- Ficou no tema: snippets `np-tmp-*` (cópias temporárias, não aparecem no site). Apagar pelo admin se quiser.

### Lições da subida (para as próximas)
1. Link do CDN **com `?v=`** no themeFilesUpsert por URL: falha sem aviso. Usar sem o parâmetro.
2. Em lote, se **um** arquivo falha, o job para ali e não grava os seguintes, sem erro.
3. **JSON por URL não grava** (nem .txt nem .json). Caminho que funciona: subir o JSON como `snippets/np-tmp-X.liquid` (por URL, um por chamada) e `themeFilesCopy` para `templates/X.json`. JSON pequeno: upsert TEXT direto.

## Prévia (30/11 ~14h)
- Home e PDP no ★ PADRÃO com o nome novo, etiqueta e selo. Judge.me automático: PDP 4,9 (21) e Kids 5–9 5,0 (2), avaliações mais recentes de 28/11.
- "Adulto" que ainda aparece vem da loja, não do tema: título do produto, menu, legenda do depoimento da Jessika → trocar às 00h com ok.

## 30/11 ~15h · ENGATILHADO (Pedro: "ainda não temos o novo protocolo definido")
- O ★ PADRÃO volta para o `antes/` (não pode entrar 01/12 00h com "Protocolo VermeFree" e "fórmula aprimorada" sem definição).
- A versão nova fica pronta em `depois/` para reaplicar quando a definição chegar. Para reaplicar: mesmo caminho (staged → fileCreate → esperar READY → themeFilesUpsert por URL **sem ?v e com um parâmetro novo, ex. ?r=N**; JSON via snippet temporário + themeFilesCopy, um por chamada).
- Antes de reaplicar: ajustar o texto à definição (nome final, "maior"/"melhor", lista da fórmula, Kit Família) e refazer a prévia.

### Lição nova
4. Se o upsert por URL for disparado **logo depois do fileCreate**, a Shopify guarda a falha daquele link e as tentativas seguintes com o mesmo link falham em silêncio. Esperar o arquivo ficar READY e, se falhar, trocar o parâmetro (?r=2, ?r=3…).
5. Jobs de upsert disparados em paralelo se atrapalham: um por vez, conferindo antes do próximo.

## 30/11 ~15h30 · ★ PADRÃO de volta ao original (36/36 conferidos: liquid por md5, JSON por conteúdo). Nada do novo protocolo entra às 00h.
