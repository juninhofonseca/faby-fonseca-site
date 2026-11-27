# Plano de Implementação: Adoção do tema DesignPhotographyPortfolio com identidade visual

**Branch**: `005-tema-identidade` | **Data**: 2026-11-27 | **Spec**: [spec.md](./spec.md)

**Input**: Especificação reescrita em `/specs/005-tema-identidade/spec.md`

## Resumo

Substituir a direção editorial quente da primeira versão da feature 005 pela linguagem visual do
tema **DesignPhotographyPortfolio**: fundo quase branco, tinta escura, tipografia sans/mono,
cabeçalho em três zonas e uma grade fotográfica densa em 2/4/6 colunas, sem hero e sem cartões.

A mudança é **visual e de composição**. O conteúdo, as rotas, o formulário LGPD, os canais de
contato, o SEO, o sitemap e o Pages CMS permanecem. Não há nova dependência de UI e nenhum código do
tema é copiado.

## Contexto Técnico

**Linguagem/Versão**: TypeScript (ES2022) no site; Node.js 24 no build; Astro 7.

**Dependências**: nenhuma nova. Astro Content Collections, `astro:assets`, `sharp`, CSS columns e
JavaScript vanilla.

**Tipografia**: Inter (sans) e IBM Plex Mono (mono), auto-hospedadas em WOFF2. No máximo duas
famílias.

**Paleta**: `#FDFAF6` (fundo), `#333333` (texto), `#5F5F5F` (apoio), `#E3DED6` (divisórias) e
`#D97941` (laranja decorativo do monograma). Links e botões usam tinta escura; nenhum roxo.

**Layout**: grade full-bleed em 2 colunas (360 px), 4 (768 px) e 6 (1280 px), com gap de 4 px. Sem
hero, sem cartões, sem cantos arredondados e sem legendas visíveis na grade.

**Testes**: Node test (conteúdo e identidade), `astro check`, Playwright em 360/768/1280 px,
axe-core (WCAG 2.1 AA) e Lighthouse CI (4G simulada).

**Plataforma-alvo**: navegadores modernos em celular, tablet e desktop; site estático no GitHub
Pages.

**Metas**: LCP < 3 s, CLS < 0,1, Lighthouse Performance ≥ 90 e Acessibilidade 100; variantes de
listagem ≤ 300 KB.

**Restrições**: pt-BR; WCAG AA; alvos ≥ 44 × 44 px; sem analytics, dark mode, i18n, comentários;
sem React, Tailwind, HeroUI, DaisyUI ou AlpineJS; sem copiar o tema.

## Constitution Check

| Princípio | Situação | Como o plano atende |
|---|---|---|
| I. Português do Brasil | ✅ | Todo texto visível, `alt`, metadados e mensagens em pt-BR. |
| II. Mobile First | ✅ | Grade desenhada em 360 px com 2 colunas; 4 em 768; 6 em 1280; alvos ≥ 44 px. |
| III. Desempenho | ✅ | Primeiras imagens prioritárias, demais lazy, WebP responsivo, sem dependência nova. |
| IV. Acessibilidade | ✅ | Um `h1` por página, landmarks, foco visível, lightbox com foco preso, contraste AA. |
| V. Simplicidade | ✅ | CSS columns em vez de biblioteca; JS apenas para filtro e lightbox. |
| VI. Custo e Hospedagem | ⚠️ dívida aceita | GitHub Pages em URL de projeto; `SITE_URL`/`SITE_BASE` permitem migrar. |
| VII. Privacidade e LGPD | ✅ | Formulário e consentimento mantidos; política atualizada; sem rastreadores. |
| VIII. Identidade de Marca | ✅ | Tokens neutros, sans/mono, grade densa e cabeçalho do tema formalizados. |
| Fluxo Spec Kit | ✅ | Spec reescrita, plano e tarefas regenerados antes da implementação. |
| Portões de qualidade | ✅ | Validação em 360/768/1280, teclado, contraste, alt, Lighthouse e CI. |

**Conclusão**: o plano passa. A única dívida continua sendo o domínio próprio, já registrada.

## Checklist de Privacidade e LGPD

- [x] **Dados coletados**: nome, telefone/WhatsApp, e-mail, categoria, data e detalhes do evento.
- [x] **Finalidade**: responder ao pedido de orçamento; base legal no consentimento.
- [x] **Operador**: Web3Forms, declarado na política.
- [x] **Retenção**: prazo informado na política; exclusão mediante solicitação.
- [x] **Direitos do titular**: acesso, correção, exclusão e revogação, com canal por e-mail.
- [x] **Consentimento**: checkbox obrigatório com link para `/privacidade/`.
- [x] **Sem rastreamento**: nenhum analytics, cookie de medição ou rastreador.
- [x] **Segredos**: nenhuma chave versionada; `PUBLIC_WEB3FORMS_KEY` vem do ambiente.
- [ ] **Verificação**: política e `tests/e2e/privacy.spec.ts` atualizados na mesma entrega (T022).

## Estrutura do Projeto

```text
content/
├── portfolio/<slug>/index.md + imagens/
├── home/index.md + images/
└── sobre/index.md + images/

public/
├── fonts/                 # Inter + IBM Plex Mono (WOFF2 + OFL)
└── og/default.jpg         # 1200 × 630, identidade neutra

src/
├── components/
│   ├── BudgetCta.astro         # link discreto de orçamento
│   ├── CategoryNav.astro
│   ├── ContactForm.astro
│   ├── Lightbox.astro
│   ├── MasonryGrid.astro
│   ├── PhotoCard.astro
│   ├── SiteHeader.astro
│   └── SiteFooter.astro
├── layouts/BaseLayout.astro
├── lib/
│   ├── categories.ts
│   ├── contact.ts
│   ├── gallery.ts
│   ├── home.ts
│   ├── sobre.ts
│   └── urls.ts
├── pages/
│   ├── index.astro
│   ├── portfolio.astro
│   ├── sobre.astro
│   ├── contato.astro
│   ├── contato/enviado.astro
│   └── privacidade.astro
├── scripts/
│   ├── gallery.client.ts
│   └── lightbox.client.ts
└── styles/
    ├── tokens.css
    └── global.css
```

**Decisão de estrutura**: projeto único Astro, sem framework de UI. O conteúdo continua em
`content/`; a identidade visual em `src/styles/tokens.css`; a grade e o lightbox em componentes
Astro + JS vanilla.

## Fluxo de Renderização e Dados

1. O build lê `content/portfolio/*/index.md`, `content/home/index.md` e `content/sobre/index.md`.
2. A home monta uma grade curada com a imagem de abertura (`heroImage`) e as fotos das três
   categorias de `featuredCategories`. O texto `heroTitle`/`heroText` vira uma abertura curta, não
   um hero.
3. O portfólio monta uma grade plana com todas as fotos publicadas; cada cartão carrega
   `data-photo-category` para o filtro.
4. O filtro esconde/mostra cartões sem recarregar, atualiza `?categoria=` e restaura com `popstate`.
5. O lightbox percorre os cartões visíveis no DOM, com foco preso e retorno ao cartão de origem.
6. `/sobre/` renderiza o Markdown completo; `/contato/` mantém o formulário; `/privacidade/` mantém
   a política.
7. `BaseLayout` injeta metadados, fontes, cabeçalho, rodapé e `theme-color`.
8. `validate-content.mjs` e `check-image-budget.mjs` rodam no CI e no deploy.

## Fases de Implementação

### Fase 0 — Referência e tokens

- Capturar a demonstração do tema em 360, 768 e 1280 px e registrar a comparação.
- Definir tokens neutros, tipografia sans/mono, gap de grade e alvos.
- Preparar as fontes e a imagem OG.

### Fase 1 — Cabeçalho e base

- Reconstruir `SiteHeader` em três zonas: marca, monograma e navegação mono.
- Reconstruir `SiteFooter` minimalista.
- Atualizar `BaseLayout` para `theme-color`, preload das fontes e metadados.
- Reescrever a base de `global.css` sem hero editorial, sem cartões e sem modo escuro.

### Fase 2 — Home imersiva

- Transformar a home em uma grade curada, com abertura curta e sem hero.
- Usar `heroImage` como primeiro tile e as fotos das categorias em destaque.
- Remover os cartões de categoria e o CTA grande.
- Manter um caminho discreto para o portfólio, Sobre e orçamento.

### Fase 3 — Portfólio e galeria

- Criar `MasonryGrid` plano com CSS columns 2/4/6.
- Ajustar `PhotoCard` para imagem full-bleed, sem cartão, sem cantos e sem legenda visível.
- Reescrever `CategoryNav` em mono, com “Todos” e as cinco categorias.
- Adaptar `gallery.client.ts` para filtrar cartões planos e mostrar o estado vazio.
- Adaptar `lightbox.client.ts` para os cartões visíveis.
- Transformar o CTA de orçamento em link discreto.

### Fase 4 — Páginas secundárias

- Aplicar a tipografia sans/mono e a paleta neutra em `/sobre/`, `/contato/`, `/contato/enviado/` e
  `/privacidade/`.
- Manter o formulário, consentimento, canais e política.

### Fase 5 — Validação e lançamento

- Atualizar testes de identidade, home, galeria, lightbox, Sobre, contato, privacidade e a11y.
- Rodar validação, build, E2E e Lighthouse.
- Comparar visualmente com o tema em 360/768/1280.
- Atualizar documentação e publicar.

## Rastreabilidade de Requisitos

| Requisito | Onde é atendido | Verificação |
|---|---|---|
| FR-001 paleta neutra | `tokens.css` | teste de contraste + `identity.spec.ts` |
| FR-002 sans/mono auto-hospedadas | `public/fonts/`, `@font-face` | E2E de fontes + Lighthouse |
| FR-003 cabeçalho em três zonas | `SiteHeader.astro` | `identity.spec.ts` + `home.spec.ts` |
| FR-004 home sem hero | `index.astro`, `MasonryGrid.astro` | `home.spec.ts` + checklist visual |
| FR-005 grade full-bleed | `MasonryGrid.astro`, `PhotoCard.astro` | `gallery.spec.ts` + checklist |
| FR-006 2/4/6 colunas | `global.css` | E2E 360/768/1280 |
| FR-007 filtro e URL | `gallery.client.ts` | `gallery.spec.ts` |
| FR-008 lightbox acessível | `Lightbox.astro`, `lightbox.client.ts` | `lightbox.spec.ts` |
| FR-009 alt obrigatório | schema + `validate-content.mjs` | `invariants.test.mjs` |
| FR-010 lazy e ≤ 300 KB | `PhotoCard.astro`, `check-image-budget.mjs` | build + `check:images` |
| FR-011 `/sobre/` | `sobre.astro` | `sobre.spec.ts` |
| FR-012 contato mantido | `contact.ts`, `ContactForm.astro` | `contact-form.spec.ts`, `contact-cta.spec.ts` |
| FR-013 política | `privacidade.astro` | `privacy.spec.ts` |
| FR-014 sem demonstração | CSS, componentes, conteúdo | busca no `dist/` |
| FR-015 metadados e OG | `BaseLayout.astro`, `public/og/` | E2E + Lighthouse SEO |
| FR-016 URLs | páginas | E2E de links + sitemap |
| FR-017 360/768/1280 | `global.css` | E2E + axe |
| FR-018 contraste AA | `tokens.css` | `identity.test.mjs` + axe |
| FR-019 sem JavaScript | HTML/CSS + progressão | E2E sem JS |
| FR-020 sem framework | `package.json` | revisão + busca no `dist/` |
| FR-021 CMS | `.pages.yml` | cenário 5 do quickstart |
| FR-022 validação | scripts + CI | jobs de CI |
| SC-001 comparação visual | tokens, header, grade | checklist + capturas |
| SC-002 2/4/6 colunas | `global.css` | E2E |
| SC-003 LCP/CLS/Lighthouse | imagens e fontes | Lighthouse CI |
| SC-004 alt e 300 KB | validação + build | CI |
| SC-005 filtros e lightbox | portfólio | E2E |
| SC-006 URLs e sitemap | rotas | E2E + sitemap |
| SC-007 zero demonstração | conteúdo e CSS | busca |
| SC-008 360/768/1280 | CSS | E2E |
| SC-009 contato/LGPD | contato e política | E2E |
| SC-010 sem framework/cópia | `package.json` | revisão |

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
|---|---|---|
| O visual continuar diferente do tema | nova rejeição | checklist e comparação lado a lado em 360/768/1280 antes do release |
| Grade densa pesar no mobile | LCP ruim | variantes WebP ≤ 300 KB, primeiras imagens prioritárias, lazy nas demais |
| CSS columns mudar a ordem visual | leitura menos linear | DOM na ordem editorial; `alt` descritivo; lightbox segue o DOM |
| Fontes mono/sans aumentarem o LCP | piora desempenho | subset latin/latin-ext, WOFF2, `swap`, preload de 2 arquivos |
| Filtro esconder cartões e quebrar o lightbox | navegação inconsistente | escopo por cartões visíveis e testes de foco |
| Cabeçalho de três zonas quebrar em 360 px | rolagem horizontal | teste em 360 px e navegação que quebra em linha |
| Regressão de contraste no laranja | reprova AA | laranja só decorativo; texto em tinta escura |
| Cópia involuntária do tema | viola escopo | recriar com Astro/CSS, sem importar React/Tailwind/HeroUI |

## Dívidas e Decisões Registradas

- **Domínio próprio**: mantido o GitHub Pages em URL de projeto; migração por `SITE_URL`/`SITE_BASE`.
- **Campos `hero*`**: mantidos no conteúdo por compatibilidade, mas renderizados como abertura curta
  e primeiro tile da grade, não como hero.
- **Sem cursor customizado/typewriter**: a referência usa efeitos de mouse; eles não entram por
  acessibilidade, mobile e simplicidade.
- **Sem dark mode**: o tema oferece alternância, mas o escopo continua light-only.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|---|---|---|
| URL de projeto do GitHub Pages (Princípio VI) | O domínio próprio está fora do escopo e a publicação atual funciona. | Migrar agora adicionaria DNS, certificado e risco sem relação com a identidade visual. |
