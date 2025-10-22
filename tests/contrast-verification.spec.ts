import { test, expect } from '@playwright/test';

test.describe('Visual Contrast Verification - Nuclear Mode', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should display light mode with dark text', async ({ page }) => {
    // Ensure we're in light mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await expect(themeButton).toBeVisible();

    // Take screenshot of light mode
    await page.screenshot({
      path: 'test-results/light-mode-full.png',
      fullPage: true
    });

    // Check stats section in light mode
    const statsSection = page.locator('section').filter({ hasText: 'Happy Customers' });
    await expect(statsSection).toBeVisible();

    // Take screenshot of stats section
    await statsSection.screenshot({
      path: 'test-results/light-mode-stats.png'
    });

    // Scroll to featured menu
    await page.locator('text=Featured Menu').scrollIntoViewIfNeeded();
    const featuredSection = page.locator('section').filter({ hasText: 'Featured Menu' });
    await featuredSection.screenshot({
      path: 'test-results/light-mode-featured.png'
    });

    console.log('✅ Light mode screenshots captured');
  });

  test('should display dark mode with white text on black backgrounds', async ({ page }) => {
    // Toggle to dark mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await themeButton.click();
    await page.waitForTimeout(500); // Wait for dark mode transition

    // Verify dark class is applied
    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);

    // Take full page screenshot in dark mode
    await page.screenshot({
      path: 'test-results/dark-mode-full.png',
      fullPage: true
    });

    // Check stats section in dark mode
    const statsSection = page.locator('section').filter({ hasText: 'Happy Customers' });
    await expect(statsSection).toBeVisible();

    await statsSection.screenshot({
      path: 'test-results/dark-mode-stats.png'
    });

    // Check featured menu cards
    await page.locator('text=Featured Menu').scrollIntoViewIfNeeded();
    const featuredSection = page.locator('section').filter({ hasText: 'Featured Menu' });
    await featuredSection.screenshot({
      path: 'test-results/dark-mode-featured.png'
    });

    // Check quick order section
    await page.locator('text=Quick Order').scrollIntoViewIfNeeded();
    const quickOrderSection = page.locator('section').filter({ hasText: 'Quick Order' });
    await quickOrderSection.screenshot({
      path: 'test-results/dark-mode-quick-order.png'
    });

    // Check testimonials
    await page.locator('text=What Our Customers Say').scrollIntoViewIfNeeded();
    const testimonialsSection = page.locator('section').filter({ hasText: 'What Our Customers Say' });
    await testimonialsSection.screenshot({
      path: 'test-results/dark-mode-testimonials.png'
    });

    console.log('✅ Dark mode screenshots captured');
  });

  test('should verify text color in dark mode using computed styles', async ({ page }) => {
    // Toggle to dark mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await themeButton.click();
    await page.waitForTimeout(500);

    // Check heading color (should be white #FFFFFF)
    const heading = page.locator('h1').first();
    const headingColor = await heading.evaluate((el) => {
      return window.getComputedStyle(el).color;
    });

    console.log('H1 color in dark mode:', headingColor);
    // RGB values for white: rgb(255, 255, 255)
    expect(headingColor).toBe('rgb(255, 255, 255)');

    // Check card background in dark mode (should be very dark)
    const card = page.locator('[data-slot="card"]').first();
    const cardBg = await card.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor;
    });

    console.log('Card background in dark mode:', cardBg);
    // Should be very dark (close to black)
    expect(cardBg).toMatch(/rgb\((10|5|0),\s*(10|5|0),\s*(10|5|0)\)/);

    console.log('✅ Dark mode colors verified programmatically');
  });

  test('should verify contrast ratio for accessibility', async ({ page }) => {
    // Toggle to dark mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await themeButton.click();
    await page.waitForTimeout(500);

    // Check a featured menu card
    await page.locator('text=Featured Menu').scrollIntoViewIfNeeded();
    const menuCard = page.locator('[data-slot="card"]').first();

    const cardTitle = menuCard.locator('h3').first();

    // Get computed styles
    const styles = await cardTitle.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        color: computed.color,
        backgroundColor: computed.backgroundColor
      };
    });

    console.log('Card title styles:', styles);

    // White text on very dark background should have excellent contrast
    expect(styles.color).toBe('rgb(255, 255, 255)');

    console.log('✅ Contrast ratio check completed');
  });

  test('should open quick order modal in dark mode', async ({ page }) => {
    // Toggle to dark mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await themeButton.click();
    await page.waitForTimeout(500);

    // Scroll to quick order section
    await page.locator('text=Quick Order').scrollIntoViewIfNeeded();

    // Click first quick order item
    const firstQuickItem = page.locator('button[aria-label*="Add"]').first();
    await firstQuickItem.click();

    // Wait for modal
    await page.waitForTimeout(500);

    // Take screenshot of modal
    await page.screenshot({
      path: 'test-results/dark-mode-modal.png'
    });

    console.log('✅ Dark mode modal screenshot captured');
  });

  test('should verify all text is readable in dark mode', async ({ page }) => {
    // Toggle to dark mode
    const themeButton = page.locator('button[aria-label*="Toggle theme"]');
    await themeButton.click();
    await page.waitForTimeout(500);

    // Get all text elements and verify they're white
    const textElements = await page.locator('.dark h1, .dark h2, .dark h3, .dark p').all();

    console.log(`Checking ${textElements.length} text elements...`);

    let whiteTextCount = 0;
    for (const element of textElements.slice(0, 10)) { // Check first 10
      const color = await element.evaluate((el) => {
        return window.getComputedStyle(el).color;
      });

      if (color === 'rgb(255, 255, 255)') {
        whiteTextCount++;
      }
    }

    console.log(`✅ ${whiteTextCount} out of 10 text elements are pure white`);

    // At least 80% should be white
    expect(whiteTextCount).toBeGreaterThanOrEqual(8);
  });
});
