import { test, expect } from '@playwright/test';

test.describe('Portfólio e filtro', () => {
  test('lista Todos e as cinco categorias', async ({ page }) => {
    await page.goto('/portfolio/');

    await expect(page.locator('[data-category-link]')).toHaveText([
      'Todos',
      'Casamentos',
      'Ensaios',
      'Família',
      'Newborn',
      'Eventos',
    ]);
    await expect(page.locator('[data-category-link="todos"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('abre com todos os cartões visíveis e sem estado vazio', async ({ page }) => {
    await page.goto('/portfolio/');

    const cards = page.locator('[data-gallery-grid] [data-photo-card]');
    const count = await cards.count();
    expect(count).toBeGreaterThan(5);

    for (const card of await cards.all()) {
      await expect(card).toBeVisible();
    }

    await expect(page.locator('[data-gallery-empty]')).toBeHidden();
    await expect(page.locator('[data-budget-cta]')).toHaveAttribute('href', '/contato/');
  });

  test('filtra sem recarregar, atualiza a URL e o orçamento', async ({ page }) => {
    await page.goto('/portfolio/');
    await page.evaluate(() => {
      (window as Window & { __noReload?: boolean }).__noReload = true;
    });

    await page.getByRole('link', { name: 'Ensaios' }).click();

    await expect(page).toHaveURL(/categoria=ensaios/);
    await expect(page.locator('[data-category-link="ensaios"]')).toHaveAttribute(
      'aria-current',
      'page',
    );

    const cards = page.locator('[data-gallery-grid] [data-photo-card]');
    for (const card of await cards.all()) {
      const category = await card.getAttribute('data-photo-category');
      if (category === 'ensaios') {
        await expect(card).toBeVisible();
      } else {
        await expect(card).toBeHidden();
      }
    }

    await expect(page.locator('[data-budget-cta]')).toHaveAttribute(
      'href',
      '/contato/?categoria=ensaios',
    );

    const noReload = await page.evaluate(
      () => (window as Window & { __noReload?: boolean }).__noReload === true,
    );
    expect(noReload).toBe(true);
  });

  test('clicar em Todos volta a exibir tudo e limpa a query', async ({ page }) => {
    await page.goto('/portfolio/?categoria=ensaios');

    await page.locator('[data-category-link="todos"]').click();

    await expect(page).toHaveURL(/\/portfolio\/$/);
    const cards = page.locator('[data-gallery-grid] [data-photo-card]');
    for (const card of await cards.all()) {
      await expect(card).toBeVisible();
    }
    await expect(page.locator('[data-category-link="todos"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page.locator('[data-gallery-empty]')).toBeHidden();
  });

  test('link direto abre a categoria pedida', async ({ page }) => {
    await page.goto('/portfolio/?categoria=ensaios');

    await expect(page.locator('[data-category-link="ensaios"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
    const cards = page.locator('[data-photo-category="ensaios"]');
    expect(await cards.count()).toBeGreaterThan(0);
    for (const card of await cards.all()) {
      await expect(card).toBeVisible();
    }
  });

  test('slug inválido cai em Todos', async ({ page }) => {
    await page.goto('/portfolio/?categoria=nao-existe');

    await expect(page.locator('[data-category-link="todos"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page.locator('[data-gallery-grid] [data-photo-card]').first()).toBeVisible();
  });

  test('botão voltar restaura a visão anterior', async ({ page }) => {
    await page.goto('/portfolio/');
    await page.getByRole('link', { name: 'Ensaios' }).click();
    await expect(page.locator('[data-category-link="ensaios"]')).toHaveAttribute(
      'aria-current',
      'page',
    );

    await page.goBack();

    await expect(page).toHaveURL(/\/portfolio\/$/);
    await expect(page.locator('[data-category-link="todos"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('categoria sem fotos mostra estado vazio', async ({ page }) => {
    await page.goto('/portfolio/?categoria=newborn');

    await expect(page.locator('[data-gallery-empty]')).toBeVisible();
    await expect(page.locator('[data-gallery-empty]')).toContainText(
      'Em breve novas fotos nesta categoria.',
    );
    await expect(page.locator('[data-category-link="newborn"]')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('a grade tem 2, 4 e 6 colunas', async ({ page }) => {
    const expected = [
      { width: 360, columns: '2' },
      { width: 768, columns: '4' },
      { width: 1280, columns: '6' },
    ];

    for (const item of expected) {
      await page.setViewportSize({ width: item.width, height: 900 });
      await page.goto('/portfolio/');
      const columns = await page
        .locator('[data-gallery-grid]')
        .evaluate((element) => getComputedStyle(element).columnCount);
      expect(columns, `largura ${item.width}px`).toBe(item.columns);
    }
  });

  test('não cria rolagem horizontal em 360, 640, 768 e 1280 px', async ({ page }) => {
    for (const width of [360, 640, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/portfolio/');

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );

      expect(overflow, `largura ${width}px`).toBeLessThanOrEqual(1);
    }
  });

  test('funciona sem JavaScript exibindo todos os cartões', async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 1280, height: 800 },
    });
    const page = await context.newPage();

    await page.goto('/portfolio/?categoria=ensaios');

    const cards = page.locator('[data-gallery-grid] [data-photo-card]');
    expect(await cards.count()).toBeGreaterThan(5);
    for (const card of await cards.all()) {
      await expect(card).toBeVisible();
    }

    await expect(page.locator('[data-category-link="todos"]')).toHaveAttribute(
      'href',
      '/portfolio/',
    );
    await expect(page.locator('[data-category-link="ensaios"]')).toHaveAttribute(
      'href',
      '/portfolio/?categoria=ensaios',
    );

    await context.close();
  });
});
