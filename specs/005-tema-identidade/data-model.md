# Modelo de Dados: Adoção do tema DesignPhotographyPortfolio

**Feature**: `005-tema-identidade` | **Revisão**: 2026-11-27

Descreve as entidades editáveis, os dados fixos de identidade e as regras verificadas no build. Os
formatos de arquivo estão em [contracts/content.md](./contracts/content.md); o comportamento das
páginas em [contracts/pages.md](./contracts/pages.md).

## Visão geral

```text
content/
  portfolio/
    <slug>/
      index.md          ← categoria + lista de fotos
      imagens/          ← imagens daquela categoria
  home/
    index.md            ← abertura curta + imagem + categorias em destaque
    images/
  sobre/
    index.md            ← texto completo da apresentação
    images/
public/
  fonts/                ← Inter + IBM Plex Mono (WOFF2)
  og/default.jpg        ← imagem padrão de compartilhamento
src/styles/tokens.css   ← identidade visual (não editável pelo painel)
src/lib/contact.ts      ← canais de contato (não editável pelo painel)
```

Cinco categorias fixas: `casamentos`, `ensaios`, `familia`, `newborn`, `eventos`.

## Entidade: Categoria

Arquivo: `content/portfolio/<slug>/index.md` (coleção Astro `categories`, uma entrada por pasta).

| Campo | Tipo | Obrigatório | Regra | Uso |
|---|---|---|---|---|
| `name` | texto | sim | 1–60 caracteres | rótulo do filtro e da seção |
| `slug` | texto | sim | `^[a-z0-9]+(?:-[a-z0-9]+)*$`; igual à pasta; único | filtro `?categoria=` e `data-photo-category` |
| `description` | texto | sim | 1–160 caracteres | texto curto do estado vazio e metadados |
| `order` | inteiro | sim | ≥ 0; único na prática | ordem das categorias no filtro |
| `active` | booleano | sim | sempre `true` nesta versão; somente leitura no painel | categoria sempre publicada |
| `photos` | lista de Foto | não (padrão `[]`) | pode ser vazia | grade da categoria |

Regras:

- O `slug` não pode ser alterado depois de publicado.
- Nesta versão não há desativação: as cinco categorias permanecem publicadas.
- Categoria sem fotos aparece no filtro e mostra “Em breve novas fotos nesta categoria.” quando
  selecionada.
- A ordem de exibição é `order`, desempatada por `name` (`pt-BR`).

## Entidade: Foto (embutida na categoria)

Item da lista `photos[]` no frontmatter da categoria.

| Campo | Tipo | Obrigatório | Regra | Uso |
|---|---|---|---|---|
| `title` | texto | sim | 1–80 caracteres | título no lightbox |
| `alt` | texto | sim | 1–160 caracteres, não vazio | `alt` da imagem e do lightbox |
| `image` | imagem | sim | `imagens/<arquivo>`; JPG, PNG ou WebP; ≤ 10 MB | original processado pelo Astro |
| `order` | inteiro | sim | ≥ 0; único dentro da categoria | ordem no DOM e na grade |
| `published` | booleano | sim | padrão `true` | foto publicada ou rascunho |
| `publishedAt` | data | não | ISO `AAAA-MM-DD`; ausente conta como `0` | desempate de ordem |

Regras:

- `image` resolve relativo ao `index.md` da categoria; o arquivo precisa existir.
- Toda foto publicada tem `alt`; foto sem `alt` bloqueia o build.
- A ordem de exibição é `order`, desempatada por `publishedAt` e `title`; sem `publishedAt` conta
  como `0`.
- A grade usa variantes ≤ 300 KB; o original pode ter até 10 MB.
- A imagem não é recortada na grade: a proporção original é preservada.

## Entidade: Conteúdo da home

Arquivo: `content/home/index.md` (coleção Astro `home`, entrada `index`).

| Campo | Tipo | Obrigatório | Regra | Uso |
|---|---|---|---|---|
| `heroTitle` | texto | sim | 1–80 caracteres | `h1` da abertura curta |
| `heroText` | texto | sim | 1–240 caracteres | uma linha de apresentação |
| `heroImage` | imagem | sim | `images/<arquivo>`; largura e altura ≥ 2400 px; ≤ 10 MB | primeiro tile da grade |
| `heroAlt` | texto | sim | 1–160 caracteres | `alt` do primeiro tile |
| `featuredCategories` | lista de slugs | sim | exatamente 3, distintos e ativos | categorias que entram na grade da home |
| `aboutTitle` | texto | sim | 1–60 caracteres | título do bloco curto sobre a Faby |
| `aboutSummary` | texto | sim | 1–400 caracteres | resumo + link para `/sobre/` |

Regras:

- A home **não tem bloco hero**: `heroTitle`/`heroText` formam uma abertura curta, e `heroImage` é o
  primeiro tile da grade.
- O texto completo da apresentação fica em `/sobre/`.
- O link “Conhecer a Faby” aponta para `/sobre/` e existe mesmo sem JavaScript.
- As fotos da home são: `heroImage` + fotos publicadas das três categorias em `featuredCategories`,
  na ordem `order` das categorias e das fotos.
- `heroImage` mantém o portão de 2400 px e o hash de placeholder antigo.
- O primeiro tile pode usar `loading="eager"`; os demais são lazy.

## Entidade: Página Sobre

Arquivo: `content/sobre/index.md` (coleção Astro `sobre`, entrada `index`).

| Campo | Tipo | Obrigatório | Regra | Uso |
|---|---|---|---|---|
| `title` | texto | sim | 1–80 caracteres | `h1` |
| `intro` | texto | sim | 1–240 caracteres | abertura |
| `body` (corpo Markdown) | Markdown | sim | 1–4000 caracteres; lido de `entry.body` | texto completo |
| `image` | imagem | não | `images/<arquivo>`; ≤ 10 MB | retrato opcional |
| `imageAlt` | texto | condicional | obrigatório se `image` existir | `alt` do retrato |
| `updatedAt` | data | não | ISO `AAAA-MM-DD` | “Atualizado em” |

Regras:

- O texto é o mesmo já publicado, em pt-BR, sem dados inventados.
- A página termina com links para `/portfolio/` e `/contato/`.
- O retrato é opcional; se existir, `imageAlt` é obrigatório.

## Entidade: Identidade visual

Não é editável pelo painel: vive em `src/styles/tokens.css`.

| Token | Valor | Restrição de uso |
|---|---|---|
| `--color-bg` | `#FDFAF6` | fundo e `theme-color` |
| `--color-surface` | `#F5F0E8` | blocos de apoio |
| `--color-text` | `#333333` | texto principal, links e botões |
| `--color-muted` | `#5F5F5F` | texto de apoio |
| `--color-border` | `#E3DED6` | divisórias |
| `--color-mark` | `#D97941` | monograma e detalhes decorativos; nunca texto pequeno |
| `--color-focus` | `#333333` | anel de foco |
| `--color-danger` | `#8A2B24` | erros |
| `--color-success` | `#2F5D3A` | sucesso |
| `--font-body` | Inter | interface e texto corrido |
| `--font-mono` | IBM Plex Mono | navegação, rótulos e números |

Regras:

- No máximo duas famílias tipográficas.
- `#333333` sobre `#FDFAF6` = 12,14:1; `#5F5F5F` sobre `#FDFAF6` = 6,14:1.
- `#D97941` sobre `#FDFAF6` = 2,98:1; é decorativo e não pode ser usado como texto.
- Nenhuma cor roxa.
- Grade: 2 colunas em 360 px, 4 em 768 px, 6 em 1280 px; gap de 4 px.

## Entidade: Perfil e canais de contato

Arquivo: `src/lib/contact.ts` (constantes). Não é conteúdo editorial.

| Constante | Valor | Uso |
|---|---|---|
| `CONTACT_EMAIL` | `juninho.fonseca@gmail.com` | rodapé, contato, política |
| `WHATSAPP_NUMBER` | `5511967458235` | links de WhatsApp |
| `WHATSAPP_MESSAGE` | `Olá, Faby! Vim pelo site e gostaria de um orçamento.` | mensagem pré-preenchida |
| `INSTAGRAM_HANDLE` | `faby.fonseca.fotografia` | texto e link |
| `INSTAGRAM_URL` | `https://www.instagram.com/faby.fonseca.fotografia/` | rodapé e contato |
| `PRIVACY_VERSION` | ISO da data de vigência | consentimento LGPD |
| `PRIVACY_EFFECTIVE_AT` | ISO da data de vigência | política |
| `WEB3FORMS_KEY` | variável de ambiente | envio; nunca versionada |

## Entidade: Metadados de compartilhamento

Derivados por página em `BaseLayout.astro`.

| Campo | Origem | Regra |
|---|---|---|
| `title` | prop da página | único por página; sufixo “| Faby Fonseca Fotografia” |
| `description` | prop da página | 1–160 caracteres, específica |
| `canonical` | `Astro.site` + `Astro.url.pathname` | absoluto; respeita `base` |
| `og:type` | prop | `website` (padrão) ou `article` |
| `og:image` | prop ou padrão | absoluto; `/og/default.jpg` como fallback |
| `og:url` | canônico | igual ao `canonical` |
| `twitter:card` | fixo | `summary_large_image` |
| `theme-color` | fixo | `#FDFAF6` |

## Relações

- Categoria 1 — N Foto (embutida).
- Home N — 3 Categoria (por `slug`; a grade segue a ordem das categorias e das fotos).
- Contato N — N Categoria (o formulário lista as cinco categorias; o link do portfólio pré-seleciona).
- Página Sobre é independente; não referencia categoria.
- Identidade visual é global.

## Invariantes verificadas no build

1. Existem exatamente cinco categorias ativas com slugs únicos e iguais ao nome da pasta.
2. Todo `slug` em `featuredCategories` existe, está ativo e não se repete; são exatamente três.
3. Toda foto publicada tem `alt` não vazio (≤ 160 caracteres) e `image` existente.
4. Toda imagem tem extensão suportada e original ≤ 10 MB.
5. Nenhuma variante de grade passa de 300 KB.
6. A imagem de abertura existe, tem largura e altura ≥ 2400 px, não é o placeholder antigo e tem
   `alt` descritivo.
7. `/sobre/` tem `title`, `intro` e corpo Markdown (`body`) não vazios; `imageAlt` existe se houver
   `image`.
8. Todos os pares de cor usados atingem o contraste mínimo; o laranja não é usado como texto.
9. Nenhuma cor roxa aparece em CSS ou HTML publicado.
10. Nenhum texto, imagem ou classe de demonstração do tema é publicado.
11. As URLs `/`, `/portfolio/`, `/contato/`, `/contato/enviado/`, `/privacidade/`, `/sobre/` e
    `/portfolio/?categoria=<slug>` respondem.
12. Nenhuma página pública fica sem `title`, `description`, canônico e `og:image`.
13. O sitemap inclui `/sobre/` e não inclui `/contato/enviado/`.
14. A grade renderiza 2/4/6 colunas em 360/768/1280 px sem rolagem horizontal.

Falha em qualquer invariante interrompe o build com o arquivo e o campo responsáveis na mensagem.
