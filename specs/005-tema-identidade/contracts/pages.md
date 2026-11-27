# Contrato de Páginas — Adoção do tema DesignPhotographyPortfolio

**Feature**: `005-tema-identidade` | **Revisão**: 2026-11-27

Define rotas, estrutura, comportamento, acessibilidade e metadados. O conteúdo está em
[content.md](./content.md).

## Rotas

| Rota | Arquivo | `og:type` | Indexável | Situação |
|---|---|---|---|---|
| `/` | `src/pages/index.astro` | `website` | sim | grade curada, sem hero |
| `/portfolio/` | `src/pages/portfolio.astro` | `website` | sim | grade plana + filtro |
| `/contato/` | `src/pages/contato.astro` | `website` | sim | formulário e canais |
| `/contato/enviado/` | `src/pages/contato/enviado.astro` | `website` | não (`noindex`) | confirmação |
| `/privacidade/` | `src/pages/privacidade.astro` | `article` | sim | política |
| `/sobre/` | `src/pages/sobre.astro` | `article` | sim | apresentação |

Todas as rotas usam `withBase()` para links internos.

## Estrutura compartilhada (`BaseLayout.astro`)

```html
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header" data-site-header>
  <a class="site-wordmark" href="/" data-site-logo>Faby Fonseca</a>
  <a class="site-monogram" href="/" aria-label="Faby Fonseca — início">FF</a>
  <nav aria-label="Navegação principal">
    <a href="/" data-nav-link="todos">Todos</a>
    <a href="/portfolio/" data-nav-link="portfolio">Portfólio</a>
    <a href="/sobre/" data-nav-link="sobre">Sobre</a>
    <a href="/contato/" data-nav-link="contato">Contato</a>
    <a href="/contato/" data-header-cta>Orçamento</a>
  </nav>
</header>
<main id="conteudo">…</main>
<footer class="site-footer" data-site-footer>
  <a href="mailto:…">e-mail</a>
  <a href="https://wa.me/…">WhatsApp</a>
  <a href="https://www.instagram.com/faby.fonseca.fotografia/" data-footer-instagram>Instagram</a>
  <a href="/sobre/" data-footer-link="sobre">Sobre</a>
  <a href="/privacidade/" data-footer-link="privacidade">Política de Privacidade</a>
</footer>
```

Regras:

- Cabeçalho em três zonas: marca à esquerda, monograma “FF” no centro e navegação à direita.
- Navegação em IBM Plex Mono, caixa alta, com `aria-current="page"` no item atual.
- O CTA de orçamento é um link discreto, não um botão grande.
- Alvos ≥ 44 × 44 px; em 360 px as zonas quebram em linhas sem rolagem horizontal.
- `theme-color` = `#FDFAF6`.
- Preload de Inter e IBM Plex Mono latin; nenhuma fonte externa.
- Rodapé minimalista com os mesmos canais e links.

## Metadados por página

| Página | `title` | `description` |
|---|---|---|
| `/` | `Faby Fonseca Fotografia` | Fotografia de casamentos, ensaios, família, newborn e eventos. |
| `/portfolio/` | `Portfólio \| Faby Fonseca Fotografia` | Galeria de casamentos, ensaios, família, newborn e eventos. |
| `/sobre/` | `Sobre \| Faby Fonseca Fotografia` | Conheça Faby Fonseca e sua forma de fotografar histórias. |
| `/contato/` | `Contato \| Faby Fonseca Fotografia` | Solicite um orçamento para casamentos, ensaios, família, newborn ou eventos. |
| `/privacidade/` | `Política de Privacidade \| Faby Fonseca Fotografia` | Como os dados do formulário são tratados. |
| `/contato/enviado/` | `Pedido enviado \| Faby Fonseca Fotografia` | Confirmação do envio. |

Todas as páginas públicas têm `canonical` absoluto, `og:title`, `og:description`, `og:image`,
`og:url`, `og:type` e `twitter:card=summary_large_image`.

## `/` — Início

Estrutura:

```html
<h1 data-home-title>{heroTitle}</h1>
<p data-home-lead>{heroText}</p>
<a data-home-portfolio href="/portfolio/">Ver portfólio</a>
<a data-home-about href="/sobre/">Sobre a Faby</a>
<a data-home-budget href="/contato/">Solicitar orçamento</a>

<div class="masonry" data-home-grid>
  <a data-photo-card data-photo-category="…" …>…</a>
  … heroImage como primeiro tile + fotos das categorias em destaque
</div>

<section data-home-about-summary>
  <h2>{aboutTitle}</h2>
  <p>{aboutSummary}</p>
  <a data-home-sobre-link href="/sobre/">Conhecer a Faby</a>
</section>
```

Regras:

- Sem bloco hero, sem cartões de categoria e sem botão grande.
- A abertura é curta: um `h1`, uma linha de texto e links discretos.
- A grade é full-bleed, em 2/4/6 colunas, com gap de 4 px.
- O primeiro tile é `heroImage`; os demais são as fotos publicadas das três categorias em
  `featuredCategories`.
- A imagem de abertura pode ser `loading="eager"` + `fetchpriority="high"`; as demais são lazy.
- O resumo da Faby fica em um bloco curto abaixo da grade, com link para `/sobre/`.

## `/portfolio/` — Portfólio

Estrutura:

```html
<h1>Portfólio</h1>
<nav aria-label="Filtrar por categoria">
  <a data-category-link="todos" aria-current="page">Todos</a>
  <a data-category-link="casamentos">Casamentos</a>
  … ensaios, familia, newborn, eventos
</nav>
<div class="masonry" data-gallery-grid>
  <a data-photo-card data-photo-category="casamentos" …>…</a>
  … todas as fotos publicadas
</div>
<p data-gallery-empty hidden>Em breve novas fotos nesta categoria.</p>
<Lightbox label="Fotos do portfólio" />
```

Regras:

- “Todos” é o padrão; todos os cartões ficam visíveis.
- Com `?categoria=<slug>` válido, apenas os cartões daquela categoria ficam visíveis; os demais
  recebem `hidden`.
- O clique no filtro atualiza a URL com `pushState`; o botão voltar dispara `popstate`.
- Categoria inválida cai em “Todos”.
- Categoria sem fotos mostra a mensagem de estado vazio.
- O CTA de orçamento aponta para `/contato/?categoria=<slug>` quando há filtro e para `/contato/` em
  “Todos”.
- A grade usa 2/4/6 colunas e não recorta as imagens.
- A ordem do DOM é a ordem editorial; o lightbox segue o DOM.

## Lightbox

- Abre ao clicar/ativar um `[data-photo-card]`.
- Exibe imagem ampliada, título e texto alternativo.
- `Esc` fecha; setas e botões navegam em ciclo.
- Foco preso no diálogo; retorno ao cartão de origem ao fechar.
- Posição anunciada em `[data-lightbox-position]` com `aria-live="polite"`.
- Sem JavaScript, o cartão abre a imagem ampliada diretamente.

## `/sobre/` — Sobre

```html
<article data-about-page>
  <h1>{title}</h1>
  <p class="page-intro">{intro}</p>
  [retrato opcional com alt]
  {body em Markdown}
  <p><a data-about-cta="portfolio" href="/portfolio/">Ver o portfólio</a></p>
  <p><a data-about-cta="orcamento" href="/contato/">Solicitar orçamento</a></p>
</article>
```

Regras:

- Tipografia sans/mono; sem hero editorial.
- Texto completo, em pt-BR, sem dados inventados.
- Alcançável pela home e pelo rodapé.
- `updatedAt`, quando presente, aparece como “Atualizado em dd/mm/aaaa”.

## `/contato/` — Contato

- `h1` “Contato”, introdução, WhatsApp (`data-contact-whatsapp`), Instagram
  (`data-contact-instagram`) e e-mail (`data-contact-email`).
- Formulário (`data-contact-form`) com nome, telefone/WhatsApp, e-mail, categoria
  (`data-category-select`), data, detalhes e consentimento LGPD.
- Categoria pré-selecionada por `?categoria=<slug>` com aviso (`data-category-note`).
- Estados de erro/sucesso com `role="status"`/`role="alert"`.
- Sem JavaScript, envio POST nativo para o Web3Forms e redirect para `/contato/enviado/`.

## `/privacidade/` — Política

- Mantém as 11 seções e a estrutura LGPD.
- Atualiza a data de vigência e o texto de consentimento.
- Afirma explicitamente que não há analytics, cookies de medição ou rastreadores.
- Lista o Web3Forms, os dados, a finalidade, a retenção e os direitos.

## `/contato/enviado/` — Confirmação

- Mantém o texto de confirmação e os caminhos de contato.
- `noindex` e fora do sitemap.

## Comportamento sem JavaScript

| Recurso | Sem JS |
|---|---|
| Navegação e conteúdo | completo |
| Filtro | todos os cartões visíveis; links `?categoria=` recarregam a página |
| Grade | completa (CSS) |
| Lightbox | cada cartão abre a imagem ampliada |
| Formulário | POST nativo + redirect |

## Acessibilidade

- Um `h1` por página; hierarquia `h1 → h2 → h3`.
- Landmarks: `header`, `nav` rotulado, `main#conteudo`, `footer`.
- Skip link visível ao foco.
- Foco visível (`outline: 3px solid var(--color-focus)`).
- Alvos ≥ 44 × 44 px.
- Contraste AA; laranja decorativo nunca em texto pequeno.
- `prefers-reduced-motion`: transições desativadas.
- Imagens com `alt`; decorativas com `alt=""`.

## Ganchos de teste

| Gancho | Onde | Uso |
|---|---|---|
| `data-site-header` / `data-site-logo` / `data-header-cta` | cabeçalho | identidade e CTA |
| `data-nav-link` | cabeçalho | navegação |
| `data-home-title` / `data-home-lead` | home | abertura curta |
| `data-home-grid` | home | grade curada |
| `data-home-sobre-link` | home | link para Sobre |
| `data-home-budget` | home | orçamento |
| `data-category-link` | portfólio | filtro (inclui `todos`) |
| `data-gallery-grid` | portfólio | grade plana |
| `data-photo-card` / `data-photo-category` | grade | cartões e filtro |
| `data-gallery-empty` | portfólio | estado vazio |
| `data-lightbox*` | portfólio | diálogo e controles |
| `data-budget-cta` | portfólio | orçamento da categoria |
| `data-contact-*` / `data-category-select` | contato | canais e formulário |
| `data-footer-instagram` / `data-footer-link` | rodapé | links |
| `data-about-page` / `data-about-cta` | Sobre | página e CTAs |

## Critérios de aceite por página

| Página | Aceite |
|---|---|
| `/` | sem hero; abertura curta; grade 2/4/6; sans/mono; caminhos discretos |
| `/portfolio/` | grade plana; “Todos” padrão; filtro com URL e voltar; lightbox |
| `/sobre/` | sans/mono; texto completo; CTAs; alcançável pela home e rodapé |
| `/contato/` | canais corretos; formulário LGPD; visual neutro |
| `/privacidade/` | 11 seções; data atualizada; ausência de rastreadores |
| `/contato/enviado/` | confirmação; `noindex`; caminhos de contato |
