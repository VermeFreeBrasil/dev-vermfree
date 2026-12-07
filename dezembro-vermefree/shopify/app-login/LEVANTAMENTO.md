# App VermeFree · login e link no obrigado (tarefa 6a34a, sex 11/12 18h) · levantamento 07/12 (só leitura)

## Como o app funciona hoje
- App: app.vermefree.com.br (Vercel, projeto vermefree-app, Vite; código em github.com/VermeFreeBrasil/vermefree-app, último commit 20/10 "Pixels da Meta (2) e tags do Google").
- Backend: Supabase VermeFree, edge function `app-api` (v4, 20/10).
- **Login não usa código por e-mail.** A cliente digita só o e-mail; a função procura uma compra com esse e-mail em `compra_aprovada` (Shopify + Guru) e, se não achar, em `shopify_orders` pagos. Achou → entra na hora. Não achou → "Não encontramos uma compra com este e-mail. Use o mesmo e-mail do pedido ou fale com a gente." Equipe/teste entram pela tabela `app_acesso_equipe`.
- Dados em dia: compra_aprovada 4.722 linhas (última 07/12), shopify_orders 4.192 (última 07/12 18h). app_customers: 17 (último 05/12).
- Logs das últimas 24h: 13 chamadas ao app-api, todas 200 (nenhum erro).

## Leitura
- O "código por e-mail que não chega" da descrição não existe na versão no ar: provavelmente é de uma versão antiga ou outro app. O que pode barrar hoje é **e-mail diferente do da compra** (cai em "não encontramos").
- O gargalo real é **ninguém saber do app** (17 de 6.500+ clientes): não há link na página de obrigado nem nos e-mails da Shopify.

## Link na página de obrigado
- A página de obrigado é do checkout da Shopify: não fica no tema, então não dá para pôr o link editando o tema.
- Caminhos: (a) Shopify › Configurações › Checkout › Personalizar › página "Obrigado": bloco de texto/imagem com o link (feito no painel); (b) e-mail "Confirmação do pedido" (Configurações › Notificações): bloco com o link; (c) mensagem da Sarah no WhatsApp pós-compra (já previsto na tarefa).
