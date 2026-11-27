import { test, expect } from '@playwright/test';

test.describe('Identidade visual do tema', () => {
  test('aplica paleta, tipografia e theme-color', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      'content',
      '#FDFAF6',
    );

    const styles = await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      const heading = getComputedStyle(document.querySelector('h1') as HTMLElement);
      const nav = getComputedStyle(document.querySelector('.site-nav a') as HTMLElement);
      const link = getComputedStyle(
        document.querySelector('[data-home-portfolio]') as HTMLElement,
      );

      return {
        background: body.backgroundColor,
        color: body.color,
        bodyFont: body.fontFamily,
        headingFont: heading.fontFamily,
        navFont: nav.fontFamily,
        linkColor: link.color,
      };
    });

    expect(styles.background).toBe('rgb(253, 250, 246)');
    expect(styles.color).toBe('rgb(51, 51, 51)');
    expect(styles.bodyFont).toContain('Inter');
    expect(styles.headingFont).toContain('Inter');
    expect(styles.navFont).toContain('IBM Plex Mono');
    expect(styles.linkColor).toBe('rgb(51, 51, 51)');
    expect(styles.headingFont).not.toContain('Cormorant');
  });

  test('cabeçalho em três zonas, sem botão grande', async ({ page }) => {
    await page.goto('/');

    const header = page.locator('[data-site-header]');
    await expect(header.locator('.site-wordmark')).toBeVisible();
    await expect(header.locator('.site-monogram')).toHaveText('FF');
    await expect(header.locator('.site-nav')).toBeVisible();
    await expect(header.locator('.button')).toHaveCount(0);
  });

  test('não usa hero nem serifada editorial', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('[data-home-hero]')).toHaveCount(0);
    await expect(page.locator('.home-hero')).toHaveCount(0);

    const font = await page
      .locator('h1')
      .evaluate((element) => getComputedStyle(element).fontFamily);
    expect(font).not.toContain('Cormorant');
  });

  test('mantém a grade 2/4/6 na home e no portfólio', async ({ page }) => {
    const expected = [
      { width: 360, columns: '2' },
      { width: 768, columns: '4' },
      { width: 1280, columns: '6' },
    ];

    for (const item of expected) {
      await page.setViewportSize({ width: item.width, height: 900 });

      await page.goto('/');
      const homeColumns = await page
        .locator('[data-home-grid]')
        .evaluate((element) => getComputedStyle(element).columnCount);
      expect(homeColumns, `home ${item.width}px`).toBe(item.columns);

      await page.goto('/portfolio/');
      const galleryColumns = await page
        .locator('[data-gallery-grid]')
        .evaluate((element) => getComputedStyle(element).columnCount);
      expect(galleryColumns, `portfólio ${item.width}px`).toBe(item.columns);
    }
  });

  test('não contém as cores roxas do tema na folha de estilo', async ({ page, request }) => {
    await page.goto('/');

    const stylesheets = await page.$$eval('link[rel="stylesheet"]', (links) =>
      links.map((link) => (link as HTMLLinkElement).href),
    );

    let css = '';
    for (const href of stylesheets) {
      const response = await request.get(href);
      expect(response.ok()).toBeTruthy();
      css += await response.text();
    }

    expect(css.toLowerCase()).not.toMatch(/#(7c3aed|8b5cf6|a855f7|6d28d9|5b21b6|4c1d95|9333ea|c084fc)/);
    expect(css.toLowerCase()).not.toMatch(/#f7f3ee|#efe8de|#2b2622|#b5715a|#8e5238/);
  });

  test('carrega fontes apenas do próprio domínio', async ({ page, baseURL }) => {
    const fontRequests: string[] = [];
    page.on('request', (request) => {
      if (request.resourceType() === 'font') fontRequests.push(request.url());
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    expect(fontRequests.length).toBeGreaterThan(0);
    for (const url of fontRequests) {
      expect(url.startsWith(baseURL ?? 'http://localhost:4321')).toBe(true);
    }
  });

  test('não cria rolagem horizontal em 360 px', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('define título, descrição, canônico e Open Graph por página', async ({ page }) => {
    const pages = [
      { path: '/', title: 'Faby Fonseca Fotografia', type: 'website' },
      { path: '/portfolio/', title: 'Portfólio | Faby Fonseca Fotografia', type: 'website' },
      { path: '/contato/', title: 'Contato | Faby Fonseca Fotografia', type: 'website' },
      { path: '/sobre/', title: 'Sobre | Faby Fonseca Fotografia', type: 'article' },
      {
        path: '/privacidade/',
        title: 'Política de Privacidade | Faby Fonseca Fotografia',
        type: 'article',
      },
    ];

    for (const item of pages) {
      await page.goto(item.path);

      await expect(page).toHaveTitle(item.title);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        /.{20,}/,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(`${item.path.replaceAll('/', '\\/')}$`),
      );
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
        'content',
        item.title,
      );
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
        'content',
        item.type,
      );
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        /\/og\/default\.jpg$/,
      );
    }
  });

  test('mantém os endereços atuais respondendo', async ({ request }) => {
    for (const path of [
      '/',
      '/portfolio/',
      '/contato/',
      '/contato/enviado/',
      '/privacidade/',
      '/sobre/',
    ]) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
    }
  });
});
