---
description: "Tarefas da reformulação visual baseada no tema DesignPhotographyPortfolio"
---

# Tarefas: Adoção do tema DesignPhotographyPortfolio com identidade visual

**Input**: Documentos de design em `/specs/005-tema-identidade/`

**Pré-requisitos**: [spec.md](./spec.md), [plan.md](./plan.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/) e [quickstart.md](./quickstart.md)

**Testes**: incluídos porque a constituição exige portões de acessibilidade, desempenho, contraste e
responsividade.

**Organização**: tarefas agrupadas por etapa de implementação. A reformulação é visual; o conteúdo,
as rotas, o formulário LGPD e o Pages CMS permanecem.

## Fase 1: Setup visual

- [ ] T001 Capturar a demonstração do tema DesignPhotographyPortfolio em 360, 768 e 1280 px e registrar a comparação inicial em `docs/validation.md`
- [ ] T002 [P] Adicionar IBM Plex Mono (latin e latin-ext, WOFF2) em `public/fonts/` com a licença OFL; manter Inter já versionada e registrar versões e origem
- [ ] T003 [P] Reescrever `src/styles/tokens.css` com a paleta neutra (`#FDFAF6`, `#333333`, `#5F5F5F`, `#E3DED6`, `#D97941` decorativo), as duas famílias sans/mono, o gap de grade e os alvos de toque
- [ ] T004 Reescrever a base de `src/styles/global.css` sem hero editorial, sem cartões e sem modo escuro, com tipografia sans/mono, fundo neutro, foco visível e grade full-bleed
- [ ] T005 Reescrever `src/components/SiteHeader.astro` com marca à esquerda, monograma central e navegação mono em caixa alta; CTA de orçamento como link discreto, sem botão grande
- [ ] T006 Reescrever `src/components/SiteFooter.astro` com links mínimos em mono, WhatsApp, Instagram, e-mail, Sobre e Privacidade
- [ ] T007 Atualizar `src/layouts/BaseLayout.astro` para `theme-color` `#FDFAF6`, preload de Inter e IBM Plex Mono, `@font-face`, canônico, Open Graph e `twitter:card`
- [ ] T008 [P] Atualizar `scripts/generate-og.mjs` para a identidade neutra e gerar `public/og/default.jpg` (1200 × 630)

## Fase 2: Grade e galeria

- [ ] T009 Criar `src/components/MasonryGrid.astro` para uma grade plana full-bleed em CSS columns (2/4/6), com gap de 4 px e `break-inside: avoid`
- [ ] T010 Reescrever `src/components/PhotoCard.astro` para imagem sem cartão, sem cantos arredondados e sem legenda visível; manter `alt`, `data-photo-card`, `data-photo-category`, `data-full-src`, `data-alt` e `data-title`
- [ ] T011 Reescrever `src/components/CategoryNav.astro` para “Todos” + cinco categorias em mono, com `aria-current` e alvo ≥ 44 px
- [ ] T012 Reescrever `src/components/BudgetCta.astro` como link discreto de orçamento, atualizado conforme a categoria visível
- [ ] T013 Reescrever `src/components/Lightbox.astro` com fundo escuro, controles mínimos, título/texto alternativo e foco preso
- [ ] T014 Reescrever `src/scripts/gallery.client.ts` para filtrar cartões planos por `data-photo-category`, mostrar “Todos” por padrão, atualizar `?categoria=`, restaurar com `popstate` e exibir estado vazio
- [ ] T015 Reescrever `src/scripts/lightbox.client.ts` para percorrer apenas os cartões visíveis, em ciclo, com `Esc` e retorno de foco
- [ ] T016 Reescrever `src/pages/index.astro` como grade curada: abertura curta com `heroTitle`/`heroText`, `heroImage` como primeiro tile, fotos das três categorias em destaque e caminhos discretos para portfólio, Sobre e orçamento
- [ ] T017 Reescrever `src/pages/portfolio.astro` como grade plana com todas as fotos publicadas, filtro de categorias e link de orçamento
- [ ] T018 Remover `src/components/HomeCategoryCard.astro` e referências ao layout de cartões de categoria

## Fase 3: Páginas secundárias

- [ ] T019 Atualizar `src/pages/sobre.astro` para a tipografia sans/mono, o mesmo fundo neutro e o retrato opcional, sem hero editorial
- [ ] T020 Atualizar `src/pages/contato.astro` e `src/components/ContactForm.astro` para o visual neutro, mantendo campos, consentimento LGPD, estados e envio sem JavaScript
- [ ] T021 Atualizar `src/pages/contato/enviado.astro` para o visual neutro e os caminhos de contato
- [ ] T022 Atualizar `src/pages/privacidade.astro` para a tipografia neutra e a declaração explícita de ausência de analytics, cookies de medição e rastreadores

## Fase 4: Testes e validação

- [ ] T023 Atualizar `tests/content/identity.test.mjs` para a nova paleta, contraste AA, ausência de roxo e uso decorativo do laranja
- [ ] T024 Criar/atualizar `tests/e2e/identity.spec.ts` para cabeçalho em três zonas, tipografia sans/mono, `theme-color`, ausência de hero, fontes locais e metadados por página
- [ ] T025 Atualizar `tests/e2e/home.spec.ts` para a grade curada, ausência de cartões de categoria, abertura curta e caminhos de conversão
- [ ] T026 Atualizar `tests/e2e/gallery.spec.ts` para a grade plana, “Todos”, filtro por categoria, URL, `popstate`, estado vazio e colunas 2/4/6
- [ ] T027 Atualizar `tests/e2e/lightbox.spec.ts` para o escopo nos cartões visíveis, navegação em “Todos”, ciclo, `Esc` e retorno de foco
- [ ] T028 Atualizar `tests/e2e/sobre.spec.ts` para a nova tipografia, metadados, links e sitemap
- [ ] T029 Atualizar `tests/e2e/contact-cta.spec.ts` e `tests/e2e/contact-form.spec.ts` para o novo visual e os caminhos de orçamento
- [ ] T030 Atualizar `tests/e2e/privacy.spec.ts` para a política e a declaração de ausência de rastreadores
- [ ] T031 Atualizar `tests/a11y/home.spec.ts`, `portfolio.spec.ts`, `sobre.spec.ts`, `contact.spec.ts` e `privacy.spec.ts` para a nova interface
- [ ] T032 Comparar manualmente home, portfólio e Sobre com a referência do tema em 360, 768 e 1280 px e registrar as capturas em `docs/validation.md`
- [ ] T033 Rodar `npm run validate:content`, `npm run test:content`, `npm run check` e `npm run build`
- [ ] T034 Rodar `npm run test:e2e` completo (desktop 1280, tablet 768, mobile 360, incluindo axe e envio sem JavaScript)
- [ ] T035 Rodar `npm run test:lighthouse` e confirmar desempenho ≥ 90, acessibilidade 100, LCP < 3 s e CLS < 0,1
- [ ] T036 Atualizar `docs/admin.md`, `README.md` e `docs/validation.md` com a nova identidade e o checklist visual
- [ ] T037 Fazer commit, push em `main`, acompanhar CI e Deploy
- [ ] T038 Conferir no site publicado a grade 2/4/6, o cabeçalho, o hero ausente, o sitemap, o OG e a ausência de roxo/dark mode/analytics

## Dependências e Ordem de Execução

```text
T001–T008 (setup visual)
    └─▶ T009–T015 (grade e galeria)
            └─▶ T016–T018 (home, portfólio e limpeza)
                    └─▶ T019–T022 (páginas secundárias)
                            └─▶ T023–T031 (testes)
                                    └─▶ T032–T035 (validação)
                                            └─▶ T036–T038 (docs e release)
```

- T003 e T004 dependem de T001 e T002.
- T005–T007 dependem de T003 e T004.
- T009–T015 dependem de T003, T004 e T005.
- T016 e T017 dependem de T009–T015.
- T019–T022 dependem de T005–T007.
- T023–T031 dependem das fases anteriores.
- T036–T038 dependem de T032–T035.

## Oportunidades de Paralelismo

- T002 e T008 podem rodar em paralelo com T001.
- T003 e T004 em sequência; T005, T006 e T009–T013 podem avançar em paralelo depois dos tokens.
- T019–T022 podem avançar em paralelo com T016–T018, desde que os tokens e o layout base estejam prontos.
- T023–T031 podem ser escritos em paralelo por área, mas só ficam verdes depois da implementação correspondente.

## Notas

- Nenhuma dependência de UI pode ser adicionada; a recriação usa Astro, HTML, CSS e JS vanilla.
- O laranja `#D97941` é decorativo; texto pequeno e links usam `#333333` ou `#5F5F5F`.
- A grade não usa cartões, bordas arredondadas ou legendas visíveis.
- O conteúdo, as rotas, o formulário LGPD e o Pages CMS não mudam.
- A foto aprovada deixa de ser hero e passa a ser o primeiro tile da grade da home.
