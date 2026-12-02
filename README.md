# Portfólio de Lucas Matos

Portfólio bilíngue de Lucas Matos, estudante de Engenharia da Computação na Universidade CEUMA. A versão 2 usa React, Vite, JavaScript e CSS.

[**Acesse o portfólio online**](https://lucas-dll.github.io/portfolio-lucas-matos/)

## Executar localmente

Requer Node.js 20 ou superior e npm. Na pasta do projeto:

```bash
npm ci
npm run dev
```

Abra [http://localhost:5173/portfolio-lucas-matos/](http://localhost:5173/portfolio-lucas-matos/).

## Testes no navegador

```bash
npx playwright install chromium
npm test
```

Os testes cobrem a ordem das seções, os três projetos, expansão e filtros de certificações, troca de idioma, menu móvel, teclado e layout em cinco larguras. Para usar um Chrome já instalado, defina `CHROME_PATH` com o caminho do executável.

## Build para GitHub Pages

```bash
npm run build
npm run preview
```

O build gera `dist/`. A prévia padrão do build fica em [http://localhost:4173/portfolio-lucas-matos/](http://localhost:4173/portfolio-lucas-matos/). O `base` do Vite aponta para `/portfolio-lucas-matos/` e os arquivos de `public/` usam esse prefixo.

O GitHub Actions gera o build e publica `dist/` no GitHub Pages a cada push em `main`. O fluxo pode ser executado manualmente pela aba **Actions**. O Guia Digital CEUMA tem um deploy independente na Vercel.

## Manutenção

- `src/components/` contém as seções e os componentes reutilizáveis.
- `src/data/` contém os textos em PT-BR e inglês, projetos, certificados e competências.
- `src/styles/` contém o layout responsivo e a paleta. Altere `--accent-color` em `global.css` para ajustar as marcas monocromáticas.
- `public/` contém as capturas do PortFlow Hub e do Guia Digital, as marcas e a imagem do certificado Everest. As credenciais da Coursera usam as URLs incorporadas nos PDFs.
- As marcas institucionais foram obtidas dos certificados. A marca CEUMA veio do protótipo do Guia Digital. Os ícones usam Lucide e React Icons, com o símbolo de Power BI do Simple Icons 11.15.0.
