# trama.pedro — Loja Digital Criativa (MVP Pronto para Publicar)

Este projeto é a primeira versão funcional da sua loja criativa **trama.pedro**, construída sem dependências pesadas (HTML5, CSS3 e JavaScript puro) para carregar rápido no celular, ser gratuita para hospedar e fácil de editar.

## Estrutura de Pastas

- `index.html` — Estrutura completa da loja (Hero, boas-vindas do Pedro, catálogo filtrável, comparativo, portfólio conceitual, sobre, etapas, FAQ, briefing e carrinho lateral).
- `css/styles.css` — Identidade visual editorial (cores papel quente `#F6F3EC`, tinta carvão `#141413`, terracota `#E85D3F` e verde sálvia `#2E6F5E`), responsividade mobile-first e animações suaves.
- `js/store-data.js` — **Arquivo principal de edição**: onde você altera seu número de WhatsApp, preços, serviços, descrições, projetos do portfólio e perguntas frequentes.
- `js/app.js` — Lógica do carrinho, filtros de categoria, cálculo automático de valores e montagem da mensagem estruturada para o WhatsApp.
- `assets/img/` — Ilustrações vetoriais (`.svg`) leves e nítidas para cada serviço e projeto conceitual.

## Como Configurar Antes de Publicar (2 minutos)

1. Abra o arquivo `js/store-data.js`.
2. Na linha `whatsappNumber: "5561999999999"`, coloque seu WhatsApp real com DDI (`55`), DDD e número (apenas números).
3. Ajuste `instagramHandle`, `instagramUrl`, `email` e `city` conforme seus dados.
4. Se quiser mudar algum preço ou pacote, edite o array `SERVICES_CATALOG` no mesmo arquivo.

## Como Publicar Gratuitamente

### Opção 1: GitHub Pages
1. Crie um repositório no GitHub (ex.: `trama-pedro`).
2. Envie todos os arquivos mantendo a estrutura de pastas (`index.html` na raiz).
3. Vá em **Settings > Pages**, selecione a branch `main` e pasta `/ (root)` e salve.

### Opção 2: Vercel ou Netlify
1. Acesse [vercel.com](https://vercel.com) ou [netlify.com](https://netlify.com) com sua conta GitHub.
2. Importe o repositório ou arraste a pasta do projeto no deploy manual.
3. Em segundos você terá um link HTTPS pronto para colocar na bio do Instagram e enviar no WhatsApp.
