# Guia de Validação — Adoção do tema DesignPhotographyPortfolio

**Feature**: `005-tema-identidade` | **Revisão**: 2026-11-27

Guia para provar que a nova identidade corresponde à referência do tema. O foco é visual: fundo
quase branco, tipografia sans/mono, cabeçalho em três zonas, grade full-bleed 2/4/6 e ausência de
hero. Conteúdo, rotas, contato, SEO e LGPD continuam válidos.

## Pré-requisitos

- Node.js 24 LTS e npm 10+.
- Dependências instaladas (`npm install`).
- Playwright com Chromium (`npx playwright install chromium`).
- Acesso ao Pages CMS, para o cenário de edição.
- Referência aberta: `https://cosmic-cactus-65b8d8.netlify.app/en/`.
- Foto de abertura aprovada: `content/home/images/hero-home.jpg` (4898 × 3266 px).

## Instalação e execução

```bash
npm install
npm run dev          # http://localhost:4321
```

Build e verificações:

```bash
npm run validate:content
npm run test:content
npm run check
npm run build
npm run preview
```

Testes:

```bash
npm run test:e2e           # desktop 1280 + tablet 768 + mobile 360
npm run test:a11y
npm run test:lighthouse    # /, /portfolio/, /contato/, /sobre/, /privacidade/
```

> Só pode existir um preview por vez. Se a porta estiver ocupada, use
> `npx astro preview stop`.

## Cenário 1 — Identidade visual do tema

1. Abrir a home em 360, 768 e 1280 px.
2. Comparar com a demonstração do tema:
   - fundo `#FDFAF6` e texto `#333333`;
   - navegação e rótulos em mono/caixa alta;
   - texto corrido em sans;
   - cabeçalho com marca à esquerda, monograma central e navegação à direita;
   - sem hero, sem título serifado grande e sem botão promocional grande.
3. Conferir que o laranja `#D97941` aparece apenas no monograma/detalhes, nunca em texto pequeno.
4. Conferir `theme-color` `#FDFAF6` e fontes carregadas do próprio domínio.

**Evidência**: capturas em 360/768/1280 px + checklist de aceite visual da spec.

## Cenário 2 — Home imersiva

1. Abrir `/`.
2. Conferir:
   - abertura curta com `h1` e uma linha de texto;
   - nenhum bloco hero, cartão de categoria ou CTA grande;
   - grade full-bleed com a imagem de abertura como primeiro tile;
   - fotos das três categorias em destaque;
   - links discretos para portfólio, Sobre e orçamento;
   - resumo da Faby abaixo da grade com “Conhecer a Faby”.
3. Em 360 px, a grade tem 2 colunas; em 768, 4; em 1280, 6.
4. Não há rolagem horizontal.

**Evidência**: `home.spec.ts` + capturas.

## Cenário 3 — Portfólio, filtro e lightbox

1. Abrir `/portfolio/`.
2. Conferir “Todos” como padrão e as cinco categorias no filtro.
3. Clicar em uma categoria:
   - apenas os cartões daquela categoria ficam visíveis;
   - a URL passa a `?categoria=<slug>`;
   - o botão voltar restaura “Todos”.
4. Abrir uma foto:
   - o lightbox mostra imagem, título e `alt`;
   - setas navegam em ciclo;
   - `Esc` fecha e o foco volta ao cartão.
5. Em “Todos”, o lightbox percorre todas as fotos visíveis; com filtro, apenas a categoria.
6. Categoria sem fotos mostra “Em breve novas fotos nesta categoria.”.
7. Repetir sem JavaScript: todos os cartões visíveis e links diretos para a imagem.

**Evidência**: `gallery.spec.ts`, `lightbox.spec.ts` e capturas.

## Cenário 4 — Página Sobre

1. Abrir `/sobre/` pela home e pelo rodapé.
2. Conferir tipografia sans/mono, texto completo, data de atualização e CTAs.
3. Conferir metadados, canônico, Open Graph `article` e presença no sitemap.

**Evidência**: `sobre.spec.ts` + captura.

## Cenário 5 — Contato e LGPD

1. Abrir `/contato/`.
2. Conferir WhatsApp, Instagram, e-mail, formulário, consentimento e visual neutro.
3. Enviar o formulário e conferir o redirect para `/contato/enviado/`.
4. Sem JavaScript, conferir o POST nativo e o redirect.
5. Conferir a política em `/privacidade/` com 11 seções e ausência de rastreadores.

**Evidência**: `contact-cta.spec.ts`, `contact-form.spec.ts`, `privacy.spec.ts`.

## Cenário 6 — Edição pelo Pages CMS

1. Abrir **Portfólio → categoria** e publicar uma foto de teste com `alt`.
2. Alterar a descrição da categoria.
3. Editar a abertura da home e o corpo da Sobre.
4. Conferir o Deploy e o site.
5. Tentar publicar foto sem `alt` e confirmar a falha do CI/Deploy.
6. Reverter a foto de teste.

**Evidência**: capturas do painel + workflows.

## Cenário 7 — Desempenho e acessibilidade

```bash
npm run validate:content
npm run test:content
npm run check
npm run build
npm run test:e2e
npm run test:a11y
npm run test:lighthouse
```

Metas:

| Métrica | Meta |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | 100 |
| LCP em 4G | < 3 s |
| CLS | < 0,1 |
| axe-core | 0 violações |
| Variante de grade | ≤ 300 KB |
| Rolagem horizontal | nenhuma em 360/768/1280 |
| Alvos de toque | ≥ 44 × 44 px |

## Checklist de release

- [ ] Comparação visual com o tema registrada em 360/768/1280 px.
- [ ] Cabeçalho em três zonas; sem hero; grade 2/4/6.
- [ ] Fundo `#FDFAF6`, texto `#333333`, sans/mono, laranja apenas decorativo.
- [ ] Sem cartões, cantos arredondados ou legendas visíveis na grade.
- [ ] `npm run validate:content` verde.
- [ ] `npm run test:content` verde.
- [ ] `npm run check` sem erros.
- [ ] `npm run build` verde e orçamento de imagens respeitado.
- [ ] `npm run test:e2e` verde em desktop, tablet e mobile.
- [ ] `npm run test:a11y` verde.
- [ ] `npm run test:lighthouse` verde com desempenho ≥ 90.
- [ ] `/sobre/` no sitemap e `/contato/enviado/` fora.
- [ ] Política com data atualizada e ausência de analytics declarada.
- [ ] Deploy concluído e site publicado conferido.

## Solução de problemas

| Sintoma | Causa provável | Correção |
|---|---|---|
| Visual ainda com hero/serifada | CSS antigo ou tokens não aplicados | conferir `tokens.css`, `global.css` e componentes |
| Grade com 3 colunas | breakpoint antigo | conferir `columns` 2/4/6 |
| Cartões com borda/canto | classe antiga | remover estilos de cartão do `PhotoCard` |
| Filtro não esconde cartões | `data-photo-category` ausente | conferir `PhotoCard` e `gallery.client.ts` |
| Lightbox pega fotos escondidas | seletor não filtra `[hidden]` | conferir `lightbox.client.ts` |
| Cabeçalho quebra em 360 px | três zonas sem wrap | ajustar `global.css` e testar |
| Fontes externas | `@font-face` apontando para CDN | usar `public/fonts/` |
| Lighthouse mede preview antigo | servidor preso | `npx astro preview stop` |

## Dívida conhecida

O site continua em `https://juninhofonseca.github.io/faby-fonseca-site/`, sem domínio próprio, como
registrado na spec e no plano.
