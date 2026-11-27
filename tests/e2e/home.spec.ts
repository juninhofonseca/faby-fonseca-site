import { test, expect } from '@playwright/test';

const INSTAGRAM_URL = 'https://www.instagram.com/faby.fonseca.fotografia/';

test.describe('Página inicial', () => {
  test('exibe o cabeçalho em três zonas, sem botão grande', async ({ page }) => {
    await page.goto('/');

    const header = page.locator('[data-site-header]');
    await expect(header.locator('.site-wordmark')).toHaveText('Faby Fonseca');
    await expect(header.locator('.site-monogram')).toHaveText('FF');
    await expect(header.getByRole('link', { name: 'Todos' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(header.getByRole('link', { name: 'Portfólio' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Sobre' })).toBeVisible();
    await expect(header.getByRole('link', { name: 'Contato' })).toBeVisible();

    const cta = page.locator('[data-header-cta]');
    await expect(cta).toHaveAttribute('href', '/contato/');
    await expect(header.locator('.button')).toHaveCount(0);
    const box = await cta.boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
  });

  test('apresenta abertura curta e caminhos de conversão', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-home-title]')).toHaveText(
      'Histórias reais, registradas com sensibilidade',
    );
    await expect(page.locator('[data-home-lead]')).toContainText(
      'Casamentos, ensaios, família, newborn e eventos.',
    );

    await expect(page.locator('[data-home-portfolio]')).toHaveAttribute(
      'href',
      '/portfolio/',
    );
    await expect(page.locator('[data-home-about]')).toHaveAttribute('href', '/sobre/');
    await expect(page.locator('[data-home-budget]')).toHaveAttribute('href', '/contato/');
    await expect(page.locator('[data-instagram-link]')).toHaveAttribute(
      'href',
      INSTAGRAM_URL,
    );

    await expect(page).toHaveTitle('Faby Fonseca Fotografia');
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /Fotografia de casamentos/,
    );
  });

  test('não tem hero nem cartões de categoria', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-home-hero]')).toHaveCount(0);
    await expect(page.locator('.home-hero')).toHaveCount(0);
    await expect(page.locator('[data-home-category]')).toHaveCount(0);
    await expect(page.locator('.home-category-card')).toHaveCount(0);
    await expect(page.locator('h1')).toHaveCount(1);
  });

  test('mostra a grade curada com imagem de abertura e categorias em destaque', async ({
    page,
  }) => {
    await page.goto('/');

    const grid = page.locator('[data-home-grid]');
    await expect(grid).toBeVisible();

    const cards = grid.locator('[data-photo-card]');
    const count = await cards.count();
    expect(count).toBeGreaterThan(3);

    const categories = await cards.evaluateAll((elements) =>
      elements.map((element) => element.getAttribute('data-photo-category')),
    );
    expect(categories).toContain('destaque');
    expect(categories).toContain('casamentos');
    expect(categories).toContain('ensaios');
    expect(categories).toContain('familia');
  });

  test('primeira imagem é prioritária e as demais são lazy', async ({ page }) => {
    await page.goto('/');

    const images = page.locator('[data-home-grid] [data-photo-card] img');
    await expect(images.first()).toHaveAttribute('loading', 'eager');
    await expect(images.first()).toHaveAttribute('fetchpriority', 'high');
    await expect(images.first()).toHaveAttribute('alt', /Retrato colorido de Faby/);

    const all = await images.all();
    for (const image of all.slice(1)) {
      await expect(image).toHaveAttribute('loading', 'lazy');
      const alt = await image.getAttribute('alt');
      expect(alt?.trim().length).toBeGreaterThan(0);
    }
  });

  test('a grade tem 2, 4 e 6 colunas', async ({ page }) => {
    const expected = [
      { width: 360, columns: '2' },
      { width: 768, columns: '4' },
      { width: 1280, columns: '6' },
    ];

    for (const item of expected) {
      await page.setViewportSize({ width: item.width, height: 900 });
      await page.goto('/');
      const columns = await page
        .locator('[data-home-grid]')
        .evaluate((element) => getComputedStyle(element).columnCount);
      expect(columns, `largura ${item.width}px`).toBe(item.columns);
    }
  });

  test('não exibe legendas visíveis na grade', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.photo-card__caption')).toHaveCount(0);
    const cardText = await page.locator('[data-home-grid] [data-photo-card]').first().innerText();
    expect(cardText.trim()).toBe('');
  });

  test('apresenta o resumo da Faby com link para a página Sobre', async ({ page }) => {
    await page.goto('/');

    const about = page.locator('[data-home-about-summary]');
    await expect(about.getByRole('heading', { level: 2 })).toHaveText('Sobre a Faby');
    await expect(about).toContainText('A fotografia é a minha forma de guardar');

    const link = page.locator('[data-home-sobre-link]');
    await expect(link).toHaveAttribute('href', '/sobre/');
    await expect(link).toContainText('Conhecer a Faby');
  });

  test('linka o Instagram na home e no rodapé de todas as páginas', async ({ page }) => {
    for (const route of ['/', '/portfolio/', '/contato/', '/sobre/', '/privacidade/']) {
      await page.goto(route);

      const footerLink = page.locator('[data-footer-instagram]');
      await expect(footerLink, `rodapé de ${route}`).toHaveAttribute(
        'href',
        INSTAGRAM_URL,
      );
      await expect(footerLink).toHaveAttribute('target', '_blank');
      await expect(footerLink).toHaveAttribute('rel', /noopener/);
    }
  });

  test('não carrega conteúdo embutido do Instagram', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('script[src*="instagram"]')).toHaveCount(0);
  });

  test('não cria rolagem horizontal em 360, 640, 768 e 1280 px', async ({ page }) => {
    for (const width of [360, 640, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      expect(overflow, `largura ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('funciona sem JavaScript', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();

    await page.goto('/');

    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('[data-home-grid] [data-photo-card]').first()).toBeVisible();
    await expect(page.locator('[data-home-sobre-link]')).toBeVisible();
    await expect(page.locator('[data-header-cta]')).toBeVisible();
    await expect(page.locator('[data-home-grid]')).toBeVisible();

    await context.close();
  });
});
