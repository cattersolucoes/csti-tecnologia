# CsTi – Consultoria e Serviços em Tecnologia

Site institucional da CsTi com informações sobre os serviços de TI, contato direto pelo WhatsApp e formulário de contato. O endereço do projeto é [csti-tecnologia.netlify.app](https://csti-tecnologia.netlify.app/).

O site usa HTML, JavaScript e Tailwind CSS. O deploy é feito na Netlify, que também recebe as mensagens pelo Netlify Forms.

## Desenvolvimento local

Use Node.js 22 ou superior, npm e a Netlify CLI.

```sh
npm ci
npm run build
netlify dev --dir public --port 8889
```

Abra [localhost:8889](http://localhost:8889). Gere o CSS novamente depois de alterar as classes do Tailwind ou o arquivo `src/tailwind.css`. Confira o recebimento de mensagens no painel de formulários após publicar o site na Netlify.
