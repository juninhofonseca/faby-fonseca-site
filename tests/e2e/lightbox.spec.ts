import { test, expect } from '@playwright/test';

test.describe('Visualização ampliada', () => {
  test('abre a foto correta e navega em ciclo em uma categoria', async ({ page }) => {
    await page.goto('/portfolio/?categoria=casamentos');

    const cards = page.locator('[data-photo-category="casamentos"]');
    await expect(cards).toHaveCount(3);

    const fullSource = await cards.nth(1).getAttribute('data-full-src');
    await cards.nth(1).click();

    const dialog = page.locator('[data-lightbox]');
    await expect(dialog).toBeVisible();
    await expect(page.locator('[data-lightbox-image]')).toHaveAttribute(
      'src',
      fullSource ?? '',
    );
    await expect(page.locator('[data-lightbox-position]')).toHaveText('Foto 2 de 3');

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText('Foto 3 de 3');

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText('Foto 1 de 3');

    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('[data-lightbox-position]')).toHaveText('Foto 3 de 3');
  });

  test('fecha com Esc e devolve o foco ao card', async ({ page }) => {
    await page.goto('/portfolio/?categoria=casamentos');

    const card = page.locator('[data-photo-category="casamentos"]').first();
    await card.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-lightbox]')).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-lightbox]')).toBeHidden();
    await expect(card).toBeFocused();
  });

  test('fecha pelo botão', async ({ page }) => {
    await page.goto('/portfolio/?categoria=casamentos');

    await page.locator('[data-photo-category="casamentos"]').first().click();
    await expect(page.locator('[data-lightbox]')).toBeVisible();

    await page.locator('[data-lightbox-close]').click();
    await expect(page.locator('[data-lightbox]')).toBeHidden();
  });

  test('mantém o foco dentro do diálogo ao navegar por Tab', async ({ page }) => {
    await page.goto('/portfolio/?categoria=casamentos');

    await page.locator('[data-photo-category="casamentos"]').first().click();
    await expect(page.locator('[data-lightbox]')).toBeVisible();

    for (let index = 0; index < 10; index += 1) {
      await page.keyboard.press('Tab');
    }

    const focusInside = await page.evaluate(() => {
      const dialog = document.querySelector('[data-lightbox]');
      return dialog?.contains(document.activeElement) ?? false;
    });

    expect(focusInside).toBe(true);
  });

  test('em Todos percorre todas as fotos visíveis', async ({ page }) => {
    await page.goto('/portfolio/');

    const cards = page.locator(
      '[data-photo-grid] li:not([hidden]) [data-photo-card]',
    );
    const total = await cards.count();
    expect(total).toBeGreaterThan(4);

    await cards.first().click();
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 1 de ${total}`,
    );

    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 3 de ${total}`,
    );

    const nextAlt = await cards.nth(3).getAttribute('data-alt');
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 4 de ${total}`,
    );
    await expect(page.locator('[data-lightbox-image]')).toHaveAttribute(
      'alt',
      nextAlt ?? '',
    );
  });

  test('com filtro percorre apenas as fotos da categoria visível', async ({ page }) => {
    await page.goto('/portfolio/?categoria=ensaios');

    const cards = page.locator('[data-photo-category="ensaios"]');
    const total = await cards.count();
    expect(total).toBeGreaterThan(1);

    await cards.first().click();
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 1 de ${total}`,
    );

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 2 de ${total}`,
    );

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 3 de ${total}`,
    );
  });

  test('abre o lightbox a partir da grade da home', async ({ page }) => {
    await page.goto('/');

    const cards = page.locator('[data-home-grid] [data-photo-card]');
    const total = await cards.count();
    expect(total).toBeGreaterThan(1);

    await cards.first().click();
    await expect(page.locator('[data-lightbox]')).toBeVisible();
    await expect(page.locator('[data-lightbox-position]')).toHaveText(
      `Foto 1 de ${total}`,
    );

    await page.keyboard.press('Escape');
    await expect(page.locator('[data-lightbox]')).toBeHidden();
  });
});
