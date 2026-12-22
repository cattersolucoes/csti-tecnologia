# Projeto CsTi

- `public/index.html` contém a página institucional em português do Brasil, com navegação por âncoras e contatos. A página `public/obrigado/index.html` recebe visitantes após o envio nativo do formulário.
- `public/assets/site.js` adiciona a navegação móvel, as animações condicionadas às preferências do visitante e o envio assíncrono do formulário. Mantenha os seletores alinhados ao HTML.
- `src/tailwind.css` contém a entrada do Tailwind e os estilos próprios. A paleta e a tipografia ficam em `tailwind.config.cjs`. Use classes literais no HTML para que a compilação detecte as classes utilizadas.
- `npm run build` gera `public/assets/site.css` e a Netlify publica apenas `public/`. O CSS gerado fica fora do controle de versão.
- O Netlify Forms detecta o formulário estático `contato` no deploy. Mantenha seu nome, o campo `form-name` e os nomes dos campos alinhados entre a marcação e o envio. O marcador `.netlify/features/netlify-forms` habilita a detecção.
