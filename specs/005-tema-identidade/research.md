# Pesquisa e Decisões — Adoção do tema DesignPhotographyPortfolio

**Feature**: `005-tema-identidade` | **Revisão**: 2026-11-27

Este documento registra as decisões da reformulação visual. Ele substitui as decisões de paleta,
tipografia e composição da primeira versão da feature 005.

## D1. Referência: demonstração oficial do tema

**Decisão**: usar a demonstração oficial do **DesignPhotographyPortfolio** como referência visual
(`https://cosmic-cactus-65b8d8.netlify.app/en/`), recriando a linguagem em Astro + CSS.

**Motivo**: a primeira versão entregou uma identidade editorial quente, com hero e serifada, que não
corresponde ao tema. A referência precisa ser explícita e verificável.

**O que será recriado**:

- fundo quase branco, tinta escura e interface neutra;
- cabeçalho em três zonas, com navegação mono em caixa alta;
- grade fotográfica full-bleed em 2/4/6 colunas;
- ausência de hero e de blocos promocionais grandes;
- imagens sem cartões, sem cantos arredondados e sem legendas visíveis.

**O que não será copiado**: React, Tailwind, HeroUI, DaisyUI, AlpineJS, Giscus, i18n, dark mode,
analytics, cursor customizado e animação de digitação.

**Verificação**: comparação lado a lado em 360, 768 e 1280 px, registrada em `docs/validation.md`.

## D2. Tokens neutros e contraste

**Decisão**: substituir a paleta quente por tokens neutros:

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#FDFAF6` | fundo e `theme-color` |
| `--color-surface` | `#F5F0E8` | blocos de apoio |
| `--color-text` | `#333333` | texto principal e links |
| `--color-muted` | `#5F5F5F` | textos de apoio |
| `--color-border` | `#E3DED6` | divisórias |
| `--color-mark` | `#D97941` | monograma e detalhes decorativos |
| `--color-focus` | `#333333` | anel de foco |
| `--color-danger` | `#8A2B24` | erros |
| `--color-success` | `#2F5D3A` | sucesso |

Contrastes calculados:

| Par | Resultado | Uso |
|---|---|---|
| `#333333` sobre `#FDFAF6` | 12,14:1 | texto e links |
| `#5F5F5F` sobre `#FDFAF6` | 6,14:1 | apoio |
| `#5F5F5F` sobre `#F5F0E8` | 5,63:1 | apoio em blocos |
| `#FDFAF6` sobre `#333333` | 12,14:1 | botões |
| `#D97941` sobre `#FDFAF6` | 2,98:1 | apenas decorativo; nunca texto |

**Alternativas descartadas**: manter o bege/terracota anterior (não corresponde ao tema); usar o
laranja em links (reprova AA).

**Verificação**: `tests/content/identity.test.mjs` e axe.

## D3. Tipografia sans/mono

**Decisão**: usar **Inter** para interface e texto corrido e **IBM Plex Mono** para navegação,
rótulos e números. Ambas auto-hospedadas em WOFF2, subsets latin e latin-ext, com `font-display:
swap`, preload dos dois arquivos latin e fallback de sistema.

**Alternativas descartadas**: manter Cormorant Garamond + Inter (serifada editorial, não é a
linguagem do tema); usar fonte externa (viola FR-002).

**Verificação**: teste E2E intercepta requisições de fonte e garante que nenhuma sai do domínio;
Lighthouse.

## D4. Cabeçalho em três zonas

**Decisão**: cabeçalho com marca à esquerda (“Faby Fonseca”), monograma central (“FF”) e navegação
à direita em mono/caixa alta: “TODOS”, “PORTFÓLIO”, “SOBRE”, “CONTATO” e um link discreto de
orçamento. Sem botão grande.

**Motivo**: é a composição mais reconhecível do tema e libera a fotografia como protagonista.

**Regras**: alvos ≥ 44 px; `aria-current` no item atual; em 360 px, as zonas quebram em linhas sem
rolagem horizontal; o monograma é texto, não imagem de marca.

**Verificação**: `tests/e2e/identity.spec.ts` e `home.spec.ts`.

## D5. Grade full-bleed 2/4/6

**Decisão**: usar CSS columns com `columns: 2` em 360 px, `4` em 768 px e `6` em 1280 px, gap de
4 px, `break-inside: avoid` e imagens com proporção natural, sem recorte.

**Motivo**: recria a densidade do tema sem biblioteca de masonry e sem JavaScript para layout.

**Trade-off**: a ordem visual das colunas não é perfeitamente linear; o DOM mantém a ordem
editorial, o `alt` descreve cada foto e o lightbox segue o DOM.

**Verificação**: E2E mede `scrollWidth` e a quantidade de colunas; comparação visual.

## D6. Home sem hero

**Decisão**: a home deixa de ter hero. `heroTitle` e `heroText` viram uma abertura curta (título e
uma linha), e `heroImage` passa a ser o primeiro tile da grade. As fotos das três categorias de
`featuredCategories` completam a grade curada.

**Motivo**: o tema não tem hero; a fotografia ocupa a tela desde o primeiro scroll.

**Regras**: a abertura não usa serifada, não tem botão grande e não ocupa mais que uma faixa curta;
o caminho para portfólio, Sobre e orçamento é discreto.

**Verificação**: `home.spec.ts` e checklist visual.

## D7. Portfólio plano com filtro

**Decisão**: o portfólio usa uma grade plana com todas as fotos publicadas. Cada cartão carrega
`data-photo-category`; o filtro esconde/mostra cartões, atualiza `?categoria=`, preserva o botão
voltar e mostra “Todos” por padrão. Categoria vazia exibe “Em breve novas fotos nesta categoria.”.

**Motivo**: a grade plana é mais fiel ao tema do que seções empilhadas por categoria.

**Verificação**: `gallery.spec.ts` e teste sem JavaScript.

## D8. Lightbox minimalista e acessível

**Decisão**: diálogo nativo com fundo escuro, imagem ampliada, título/texto alternativo, botões
“Anterior”, “Próxima” e “Fechar”, setas, `Esc`, foco preso e retorno ao cartão de origem. O escopo
são os cartões visíveis no DOM.

**Verificação**: `lightbox.spec.ts` e axe.

## D9. Páginas secundárias na mesma linguagem

**Decisão**: `/sobre/`, `/contato/`, `/contato/enviado/` e `/privacidade/` usam fundo neutro,
tipografia sans/mono, links em tinta escura e componentes sem cartões arredondados. O formulário e
a política continuam funcionando.

**Verificação**: testes de Sobre, contato, privacidade e a11y.

## D10. Desempenho e imagens

**Decisão**: primeiras imagens visíveis com prioridade; demais com `loading="lazy"`; WebP responsivo;
variantes de grade ≤ 300 KB; originais ≤ 10 MB; fontes com `swap` e preload de dois arquivos.

**Verificação**: `check-image-budget.mjs`, Lighthouse e `quickstart`.

## D11. Acessibilidade

**Decisão**: WCAG 2.1 AA; um `h1` por página; landmarks; skip link; foco visível; alvos ≥ 44 px;
`alt` obrigatório; contraste AA; `prefers-reduced-motion`; nenhum efeito dependente de mouse.

**Verificação**: axe, teste de contraste e revisão manual.

## D12. Remoções e escopo técnico

**Decisão**: não adicionar dark mode, i18n, comentários, analytics, React, Tailwind, HeroUI, DaisyUI
ou AlpineJS. Nenhum código do tema é copiado. O CMS continua sendo o Pages CMS.

**Verificação**: busca no `dist/` e revisão de `package.json`.

## D13. Modelo de conteúdo preservado

**Decisão**: manter as cinco categorias, as fotos embutidas, a home e a Sobre. Os campos `heroTitle`,
`heroText`, `heroImage` e `heroAlt` permanecem por compatibilidade, mas são renderizados como
abertura curta e primeiro tile da grade — não como hero.

**Motivo**: evitar migração de conteúdo e preservar o Pages CMS.

**Verificação**: `validate-content.mjs` e cenário 5 do quickstart.

## D14. Imagem de compartilhamento

**Decisão**: gerar `public/og/default.jpg` (1200 × 630) com fundo neutro, tipografia sans/mono e o
monograma laranja; atualizar `scripts/generate-og.mjs`.

**Verificação**: E2E confere `og:image` absoluto e status 200.

## D15. Aceite visual como teste

**Decisão**: além dos testes técnicos, o release exige comparação lado a lado com a demonstração do
tema em 360, 768 e 1280 px, com o checklist de aceite visual da spec.

**Itens obrigatórios**: fundo `#FDFAF6`; sans/mono; cabeçalho em três zonas; sem hero; grade 2/4/6;
sem cartões/cantos/legendas; lightbox acessível; sem dark/i18n/comentários/analytics/cursor.

**Verificação**: capturas em `docs/validation.md` e revisão manual.

## D16. Riscos

| Risco | Mitigação |
|---|---|
| O visual continuar diferente do tema | checklist e comparação antes do release |
| Grade densa pesar no mobile | variantes ≤ 300 KB, prioridade nas primeiras imagens, lazy |
| CSS columns mudar a ordem visual | DOM na ordem editorial; `alt` descritivo; lightbox segue o DOM |
| Fontes aumentarem o LCP | WOFF2, subsets, `swap`, preload |
| Filtro esconder cartões e quebrar o lightbox | escopo por cartões visíveis + testes |
| Cabeçalho quebrar em 360 px | teste de overflow e quebra em linha |
| Cópia involuntária do tema | recriar com Astro/CSS, sem importar os frameworks do tema |
