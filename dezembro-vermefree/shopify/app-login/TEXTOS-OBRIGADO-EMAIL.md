# App VermeFree · textos para a página de obrigado e o e-mail de confirmação (08/12)
Copy tirada da tela de entrada do app (app.vermefree.com.br): "Seu protocolo, um dia de cada vez. Cronograma na lua nova, o que tomar em cada momento do dia e o Guia de Alimentos, tudo no seu celular." Entrada só com o e-mail da compra.

## 1. Página de obrigado (Shopify › Configurações › Checkout › Personalizar › página "Obrigado")
Título: **Acompanhe seu protocolo no app VermeFree**
Texto: O cronograma na lua nova, o que tomar em cada momento do dia e o Guia de Alimentos, tudo no seu celular. Para entrar, use o mesmo e-mail desta compra.
Botão / link: **Abrir o app** → https://app.vermefree.com.br/?utm_source=shopify&utm_medium=obrigado&utm_campaign=app
(Se o editor não tiver bloco de texto ou botão nesta página, usar só os passos 2 e 3.)

## 2. E-mail "Confirmação do pedido" (Shopify › Configurações › Notificações › Confirmação do pedido › Editar código)
Colar logo depois do bloco de resumo do pedido (antes do rodapé):

```html
<table class="row" style="width:100%;margin:24px 0">
  <tr><td style="background:#0b3b2c;border-radius:12px;padding:22px;text-align:center;color:#f2f7ee;font-family:Arial,sans-serif">
    <p style="margin:0 0 6px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#c6f24e;font-weight:bold">App VermeFree</p>
    <p style="margin:0 0 8px;font-size:20px;font-weight:bold">Acompanhe seu protocolo, um dia de cada vez</p>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.5;color:#cfe0d4">Cronograma na lua nova, o que tomar em cada momento do dia e o Guia de Alimentos, tudo no seu celular. Entre com o e-mail desta compra: <b style="color:#ffffff">{{ email }}</b></p>
    <a href="https://app.vermefree.com.br/?utm_source=shopify&utm_medium=email_confirmacao&utm_campaign=app" style="display:inline-block;background:#c6f24e;color:#0b2a1f;font-weight:bold;font-size:15px;text-decoration:none;padding:13px 26px;border-radius:10px">Abrir o app</a>
  </td></tr>
</table>
```
Depois de salvar: "Enviar e-mail de teste" no mesmo editor para conferir.

## 3. WhatsApp pós-compra (Sarah)
"O seu pedido já está com a gente 💚 Enquanto ele chega, entre no app VermeFree: lá tem o cronograma na lua nova, o que tomar em cada momento do dia e o Guia de Alimentos. É só entrar com o e-mail da compra: https://app.vermefree.com.br"
