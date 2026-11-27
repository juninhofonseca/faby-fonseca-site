# Especificação da Funcionalidade: Adoção do tema DesignPhotographyPortfolio com identidade visual

**Feature Branch**: `005-tema-identidade`

**Created**: 2026-10-25

**Reescrita**: 2026-11-27

**Status**: Especificação reescrita para revisão

**Input**: O design entregue na primeira versão da feature 005 não corresponde à identidade visual
proposta. A referência correta é o tema **DesignPhotographyPortfolio** em sua demonstração oficial:
fundo quase branco, navegação monoemática, grade fotográfica densa e quase nenhum texto de abertura.
A nova versão deve recriar essa linguagem visual em Astro + CSS, preservando conteúdo, rotas,
contato, SEO, acessibilidade e LGPD.

## Contexto

A primeira entrega da feature 005 criou uma identidade editorial quente — fundo bege, títulos em
Cormorant Garamond, hero grande e galeria em três colunas. Essa direção não é a identidade do tema
**DesignPhotographyPortfolio**, cuja linguagem é:

- fundo quase branco e interface neutra;
- tipografia sans/mono, sem serifada editorial;
- cabeçalho em três zonas, com navegação curta em caixa alta;
- grade de imagens full-bleed, densa, em 2/4/6 colunas;
- ausência de hero ou de blocos promocionais grandes;
- imagens sem cartões, sem cantos arredondados e com legendas apenas no lightbox;
- microinterações discretas, sem depender de animação para compreender o conteúdo.

Esta especificação substitui a direção visual anterior da feature 005. O conteúdo editorial, as URLs
e os caminhos de contato permanecem; a composição visual, os tokens e a estrutura da home/portfólio
mudam.

## Decisões de Clarificação

- **Referência visual**: demonstração oficial do tema DesignPhotographyPortfolio.
- **Escopo da refação**: reescrever a feature 005 no lugar de criar uma feature nova.
- **Tipografia**: sans/mono, como no tema; não usar a serifada editorial anterior.
- **Home e portfólio**: grade imersiva sem hero, com 2/4/6 colunas.
- **Preservar**: conteúdo e rotas atuais; WhatsApp, Instagram, e-mail e formulário LGPD; SEO,
  sitemap e Open Graph; WCAG AA, mobile first e desempenho.
- **Manter removidos**: dark mode, i18n, comentários e analytics.
- **Sem framework de UI**: recriar o visual apenas com Astro, HTML e CSS; sem React, Tailwind ou
  HeroUI e sem copiar código do tema.

## Cenários de Usuário e Testes *(obrigatório)*

### História de Usuário 1 - Reconhecer a identidade do tema (Prioridade: P1)

O visitante abre o site e reconhece imediatamente a linguagem do tema: fundo quase branco, interface
discreta, navegação monoemática e a fotografia ocupando a tela. A marca aparece, mas não compete com
as imagens.

**Por que esta prioridade**: a versão anterior não foi aceita justamente porque a primeira impressão
não correspondia à referência visual.

**Teste independente**: comparar lado a lado, em 360, 768 e 1280 px, a home, o portfólio e a página
Sobre com a demonstração do tema; conferir cabeçalho, tipografia, paleta, densidade da grade e
ausência de hero.

**Cenários de aceite**:

1. **Dado** que o visitante abre qualquer página, **quando** ela carrega, **então** vê fundo
   `#FDFAF6`, texto `#333333`, textos de apoio em tom neutro acessível e nenhuma cor roxa.
2. **Dado** que o visitante compara o site com a referência, **quando** observa o cabeçalho,
   **então** encontra a marca à esquerda, um monograma central e a navegação curta à direita, em
   sans/mono e caixa alta, sem botão grande de orçamento.
3. **Dado** que o visitante percorre a home e o portfólio, **quando** a grade carrega, **então** vê
   imagens full-bleed em 2, 4 e 6 colunas, sem cartões, sem cantos arredondados e com espaçamento
   mínimo.
4. **Dado** que o visitante lê títulos e textos, **quando** compara com a versão anterior, **então**
   não encontra hero grande nem títulos serifados de abertura; a tipografia é sans/mono.
5. **Dado** que o visitante usa teclado ou leitor de tela, **quando** percorre a interface,
   **então** todos os controles continuam operáveis, com foco visível e contraste AA.

---

### História de Usuário 2 - Explorar as fotos como protagonistas (Prioridade: P1)

O visitante quer ver o trabalho da Faby. A home e o portfólio apresentam uma grade contínua, densa e
imersiva, com filtro por categoria e lightbox acessível. Não há blocos promocionais competindo com as
fotos.

**Por que esta prioridade**: a galeria é o produto do site e a referência visual é centrada na
fotografia.

**Teste independente**: abrir a home e o portfólio, percorrer as categorias, filtrar, ampliar uma foto,
navegar entre fotos e voltar ao ponto de origem usando apenas teclado.

**Cenários de aceite**:

1. **Dado** que o visitante abre a home, **quando** a página carrega, **então** vê uma grade de fotos
   em mosaico, sem hero e sem bloco de boas-vindas extenso.
2. **Dado** que o visitante abre o portfólio, **quando** a página carrega, **então** vê “Todos” como
   padrão e as cinco categorias disponíveis para filtro.
3. **Dado** que o visitante escolhe uma categoria, **quando** aciona o filtro, **então** vê apenas as
   fotos daquela categoria e o endereço reflete a escolha.
4. **Dado** que o visitante abre uma foto, **quando** a visualiza ampliada, **então** consegue
   avançar, voltar e fechar pelo teclado, e o foco retorna à foto de origem.
5. **Dado** que o visitante usa leitor de tela, **quando** percorre a grade, **então** toda foto tem
   texto alternativo descritivo e a ordem de leitura acompanha o DOM.
6. **Dado** que o visitante usa 360 px, **quando** percorre a grade, **então** ela aparece em duas
   colunas, sem rolagem horizontal.

---

### História de Usuário 3 - Encontrar o caminho para contratar (Prioridade: P2)

O visitante entende quem é a Faby, vê o trabalho e chega ao contato. O caminho existe, mas é discreto
e integrado à navegação, sem um botão promocional grande no cabeçalho.

**Por que esta prioridade**: a identidade minimalista não pode esconder o objetivo comercial.

**Teste independente**: na home, acionar o link de orçamento do cabeçalho/rodapé, os contatos do
rodapé e o formulário; confirmar destinos, mensagem pré-preenchida do WhatsApp e consentimento LGPD.

**Cenários de aceite**:

1. **Dado** que o visitante está em qualquer página, **quando** olha o cabeçalho, **então** encontra a
   marca, a navegação Todos/Portfólio/Sobre/Contato e um caminho discreto para orçamento.
2. **Dado** que o visitante aciona o WhatsApp, **quando** o aplicativo abre, **então** a mensagem já
   está preenchida com o pedido de orçamento.
3. **Dado** que o visitante prefere Instagram, **quando** aciona o link, **então** chega ao perfil
   `@faby.fonseca.fotografia` em uma nova aba.
4. **Dado** que o visitante quer explicar o evento, **quando** abre `/contato/`, **então** encontra o
   formulário atual, com consentimento LGPD, funcionando no novo visual.

---

### História de Usuário 4 - Conhecer a Faby em uma página própria (Prioridade: P2)

O visitante interessado quer saber quem está por trás das fotos. A página Sobre usa a mesma linguagem
visual da grade, com tipografia sans/mono, respiro e caminhos para o portfólio e o orçamento.

**Por que esta prioridade**: a confiança pessoal fecha contratos de fotografia, mas a página não pode
voltar à linguagem editorial anterior.

**Teste independente**: abrir `/sobre/` pela home e pelo rodapé, ler o texto e seguir para o portfólio
e o orçamento.

**Cenários de aceite**:

1. **Dado** que o visitante está na home, **quando** termina de percorrer a grade, **então** encontra
   um caminho discreto para `/sobre/`.
2. **Dado** que o visitante abre `/sobre/`, **quando** lê a página, **então** encontra o texto completo
   de apresentação em português do Brasil, sem dados inventados.
3. **Dado** que o visitante termina de ler, **quando** procura o próximo passo, **então** encontra
   links para o portfólio e para solicitar orçamento.
4. **Dado** que o visitante usa qualquer página, **quando** chega ao rodapé, **então** encontra Sobre
   e Política de Privacidade.

---

### História de Usuário 5 - Manter o site sem programar (Prioridade: P3)

A Faby publica fotos, ajusta descrições e edita os textos da home e da página Sobre pelo Pages CMS.
A nova estrutura de conteúdo continua organizada por pasta de categoria.

**Por que esta prioridade**: a reformulação visual não pode quebrar a autonomia editorial.

**Teste independente**: publicar uma foto, alterar a descrição de uma categoria e editar os textos da
home/Sobre no painel; conferir o resultado depois do deploy.

**Cenários de aceite**:

1. **Dado** que a Faby abre o painel, **quando** procura uma categoria, **então** encontra uma pasta
   com a descrição e as fotos daquela categoria.
2. **Dado** que a Faby publica uma foto nova, **quando** o deploy termina, **então** a foto aparece na
   grade, com o texto alternativo informado.
3. **Dado** que a Faby altera os textos da home ou da Sobre, **quando** publica, **então** o site
   exibe o novo texto sem alteração de código.
4. **Dado** que a Faby envia uma imagem sem texto alternativo, **quando** o deploy roda, **então**
   recebe uma mensagem clara e o site anterior continua no ar.

---

### Casos Limite

- **Foto real do hero não existe mais como hero**: a foto aprovada passa a integrar a grade ou a
  página Sobre; não há bloco hero separado.
- **Foto muito alta ou muito larga**: a imagem se ajusta à coluna sem estourar a largura e sem
  recorte do assunto principal.
- **Categoria sem fotos**: aparece na grade com nome, descrição curta e mensagem “Em breve novas fotos
  nesta categoria.”, sem cartão vazio.
- **Rede 4G lenta**: as primeiras imagens visíveis recebem prioridade; as demais carregam sob
  demanda, e o texto permanece legível antes das fotos.
- **Fonte não carrega**: o texto usa sans/mono de sistema equivalente, sem texto invisível e sem
  deslocamento perceptível do layout.
- **Contraste do laranja de marca**: o laranja do monograma é decorativo e nunca é usado como texto
  pequeno; links e botões usam tinta escura.
- **Link antigo compartilhado**: endereços atuais continuam respondendo, incluindo
  `/portfolio/?categoria=<slug>`.
- **JavaScript desabilitado**: grade, categorias, textos e contatos continuam acessíveis.
- **Zoom de 200% e tela de 360 px**: títulos, botões e legendas continuam legíveis e sem corte.
- **Visitante com `prefers-reduced-motion`**: nenhuma transição ou animação é obrigatória.

## Requisitos *(obrigatório)*

### Requisitos Funcionais

- **FR-001**: Todas as páginas devem usar a paleta do tema: fundo `#FDFAF6`, texto `#333333`, apoio
  `#5F5F5F`, divisórias em tom neutro e laranja de marca `#D97941` restrito ao monograma e a detalhes
  decorativos. Links e botões usam tinta escura; nenhuma cor roxa. A meta tag `theme-color` deve usar
  `#FDFAF6`.
- **FR-002**: O site inteiro deve usar no máximo duas famílias tipográficas: uma sans para interface e
  texto corrido e uma mono para navegação, rótulos e números. As fontes devem ser servidas pelo
  próprio site, com fallback de sistema e sem requisição a serviços de terceiros.
- **FR-003**: O cabeçalho deve ter três zonas — marca à esquerda, monograma no centro e navegação à
  direita —, com navegação curta em caixa alta, sem botão promocional grande. O caminho de orçamento
  deve existir como link discreto e operável por teclado, com alvo de toque de pelo menos 44 × 44 px.
- **FR-004**: A home deve ser uma grade imersiva de fotografias, sem bloco hero e sem título serifado
  de abertura. Pode haver uma linha curta de apresentação e o filtro de categorias, mas a fotografia
  deve ocupar a maior parte da tela.
- **FR-005**: A home e o portfólio devem exibir as imagens full-bleed, sem cartões, sem cantos
  arredondados, com espaçamento mínimo e sem legendas visíveis na grade; título e texto alternativo
  aparecem no lightbox.
- **FR-006**: A grade deve usar 2 colunas em 360 px, 4 colunas em 768 px e 6 colunas em 1280 px, sem
  rolagem horizontal em nenhuma dessas larguras.
- **FR-007**: O visitante deve poder filtrar o portfólio por categoria; o filtro exibe apenas a
  categoria escolhida, esconde as demais, reflete a escolha em `?categoria=<slug>` e preserva o botão
  voltar do navegador. “Todos” é o padrão.
- **FR-008**: O visitante deve poder ampliar uma foto e navegar entre as fotos visíveis por teclado,
  fechando com `Esc` e retornando o foco ao ponto de origem.
- **FR-009**: Toda imagem deve ter texto alternativo descritivo, obrigatório na publicação; nenhuma
  imagem pode ser publicada sem `alt`.
- **FR-010**: Todas as imagens fora da primeira dobra devem carregar sob demanda, e nenhuma variante
  de imagem usada na grade pode passar de 300 KB.
- **FR-011**: A página `/sobre/` deve manter o texto completo de apresentação, com tipografia sans/mono
  e caminhos para o portfólio e o orçamento, sem retornar ao hero editorial anterior.
- **FR-012**: O contato deve manter WhatsApp com mensagem pré-preenchida, Instagram
  `@faby.fonseca.fotografia`, e-mail `juninho.fonseca@gmail.com`, textos orientativos e formulário com
  consentimento LGPD.
- **FR-013**: A Política de Privacidade deve descrever os dados coletados, o serviço de envio, os
  direitos do titular e afirmar que o site não usa analytics, cookies de medição ou rastreadores; a
  data de vigência deve ser atualizada.
- **FR-014**: O site não deve exibir comentários, seletor de idioma, modo escuro, textos, nomes ou
  imagens de demonstração do tema.
- **FR-015**: Todas as páginas indexáveis devem ter título e descrição próprios, canônicos, Open Graph
  (título, descrição, imagem e tipo) e constar no sitemap; `/contato/enviado/`, por ser `noindex`, fica
  fora do sitemap; deve existir uma imagem padrão de compartilhamento com a identidade da marca.
- **FR-016**: Os endereços atuais devem continuar funcionando — `/`, `/portfolio/`, `/contato/`,
  `/contato/enviado/`, `/privacidade/` e `/portfolio/?categoria=<slug>` — e `/sobre/` deve ser
  mantido sem quebrar links existentes.
- **FR-017**: Todo o site deve funcionar a partir de 360 px, sem rolagem horizontal em 360, 768 e
  1280 px, com navegação por teclado e foco visível.
- **FR-018**: Todo texto deve atingir contraste mínimo WCAG AA, incluindo textos de apoio, botões e
  legendas; o laranja de marca não pode ser usado como texto pequeno.
- **FR-019**: A galeria e o restante do conteúdo devem continuar funcionando sem JavaScript, e
  nenhum conteúdo essencial pode depender de script.
- **FR-020**: Nenhuma dependência de framework de UI pode ser adicionada; a implementação usa Astro,
  HTML e CSS existentes, sem React, Tailwind ou HeroUI e sem copiar código do tema.
- **FR-021**: A edição pelo Pages CMS deve continuar disponível para categorias, fotos, textos da home
  e da página Sobre, com cada categoria organizada como uma pasta que reúne descrição e fotos.
- **FR-022**: A validação de conteúdo deve continuar bloqueando publicação inválida: imagem sem
  `alt`, categoria inexistente ou fora das cinco, arquivo ausente, formato não suportado, original
  acima de 10 MB, variante de listagem acima de 300 KB, categoria em destaque inválida e textos
  obrigatórios vazios.

### Entidades-Chave *(incluir se a funcionalidade envolver dados)*

- **Identidade visual**: paleta neutra quase branca, tinta escura, laranja de marca decorativo,
  tipografia sans/mono e regras de composição da grade; centralizada em tokens de CSS.
- **Categoria**: nome, slug, descrição curta, ordem, situação sempre publicada nesta versão e o
  conjunto de fotos daquela categoria.
- **Foto**: imagem original, texto alternativo, título interno, categoria, ordem e data de publicação.
- **Página institucional**: conteúdo editável da home e da página Sobre (títulos, textos, foto e
  categorias em destaque).
- **Perfil e canais de contato**: Instagram, WhatsApp, e-mail e formulário, definidos uma única vez e
  reutilizados em todas as páginas.
- **Metadados de compartilhamento**: título, descrição, imagem padrão e endereço canônico por página.

## Critérios de Sucesso *(obrigatório)*

### Resultados Mensuráveis

- **SC-001**: 0 diferenças críticas na comparação lado a lado com a demonstração do tema em 360, 768
  e 1280 px: fundo quase branco, cabeçalho em três zonas, navegação sans/mono, grade 2/4/6 e ausência
  de hero.
- **SC-002**: A grade exibe 2 colunas em 360 px, 4 em 768 px e 6 em 1280 px, sem rolagem horizontal.
- **SC-003**: A home atinge LCP abaixo de 3 segundos em 4G simulada e CLS abaixo de 0,1; a auditoria
  Lighthouse fica com desempenho igual ou superior a 90 e acessibilidade 100.
- **SC-004**: 0 imagens publicadas sem texto alternativo e 0 variantes de listagem acima de 300 KB.
- **SC-005**: As cinco categorias aparecem no portfólio, 100% dos filtros abrem a categoria correta e
  o lightbox percorre apenas as fotos visíveis.
- **SC-006**: 100% dos endereços atuais continuam respondendo e nenhum link interno quebra; a página
  Sobre responde em `/sobre/` e consta no sitemap, e `/contato/enviado/` não consta no sitemap.
- **SC-007**: 0 elementos de demonstração do tema, comentários, seletor de idioma ou modo escuro
  aparecem no site publicado.
- **SC-008**: O site funciona em 360, 768 e 1280 px sem rolagem horizontal e com alvos de toque de
  pelo menos 44 × 44 px.
- **SC-009**: O contato mantém WhatsApp, Instagram, e-mail e formulário LGPD funcionando, e a
  política declara a ausência de analytics, cookies e rastreadores.
- **SC-010**: Nenhum framework de UI, tema de terceiros ou código copiado é adicionado; a edição pelo
  Pages CMS continua funcionando.

## Checklist de Aceite Visual

A implementação só é aceita se, na comparação com a demonstração do tema:

- [ ] o fundo é `#FDFAF6` e o texto principal é `#333333`;
- [ ] a navegação e os rótulos usam mono em caixa alta, e o texto corrido usa sans;
- [ ] o cabeçalho tem marca à esquerda, monograma no centro e navegação à direita;
- [ ] não existe hero grande nem título serifado de abertura;
- [ ] a home e o portfólio são dominados por uma grade full-bleed;
- [ ] a grade tem 2/4/6 colunas e espaçamento mínimo;
- [ ] as imagens não têm cartões, cantos arredondados ou legendas visíveis;
- [ ] o lightbox é acessível e mostra título e texto alternativo;
- [ ] não há dark mode, i18n, comentários, analytics ou cursor customizado;
- [ ] a comparação em 360, 768 e 1280 px não revela diferenças críticas de composição.

## Fora de Escopo

- Formulário de agendamento.
- Área administrativa própria; a edição continua no Pages CMS.
- Modo escuro com paleta própria.
- Analytics, cookies de medição, pixel ou teste A/B.
- Comentários, newsletter, feed do Instagram embutido ou Giscus.
- Seletor de idioma e conteúdo em outros idiomas.
- React, Tailwind CSS, HeroUI, DaisyUI, AlpineJS ou qualquer framework de UI.
- Cópia do código-fonte do tema DesignPhotographyPortfolio.
- Cursor customizado, animação de digitação e efeitos que dependam de mouse.
- Domínio próprio e banco de imagens real além das fotos fornecidas.
- Reescrita dos textos institucionais: o conteúdo atual é mantido.

## Assunções

- A demonstração oficial do tema é a referência visual; o código do tema não será copiado.
- A paleta e a tipografia são um contrato de design, não campos do painel.
- O laranja de marca é decorativo; links e botões usam tinta escura para garantir AA.
- A foto aprovada atualmente no hero passa a integrar a grade ou a página Sobre; não há mais bloco
  hero separado.
- As cinco categorias continuam fixas nesta versão.
- O e-mail de contato continua `juninho.fonseca@gmail.com`.
- Não haverá analytics; a política afirma isso de forma explícita.
- O site continua publicado em `https://juninhofonseca.github.io/faby-fonseca-site/`, sem domínio
  próprio nesta versão.
- O formulário atual, a chave do Web3Forms e o fluxo de confirmação continuam válidos.
