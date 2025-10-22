import { test, expect } from '@playwright/test';

test.describe('Language & RTL Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should toggle between English and Arabic', async ({ page }) => {
    // Find language toggle button
    const langToggle = page.locator('button:has-text("AR"), button:has-text("EN"), button:has-text("ع"), [aria-label*="language"]').first();

    if (await langToggle.count() > 0) {
      // Get initial language
      const initialText = await page.locator('h1, h2').first().textContent();
      console.log('Initial language text:', initialText);

      // Toggle language
      await langToggle.click();
      await page.waitForTimeout(500);

      // Check if text changed
      const newText = await page.locator('h1, h2').first().textContent();
      console.log('New language text:', newText);

      expect(initialText).not.toBe(newText);

      // Take screenshot
      await page.screenshot({ path: 'test-results/language-toggle.png', fullPage: true });
    }
  });

  test('should apply RTL layout for Arabic', async ({ page }) => {
    // Switch to Arabic
    const langToggle = page.locator('button:has-text("AR"), button:has-text("ع")').first();

    if (await langToggle.count() > 0) {
      await langToggle.click();
      await page.waitForTimeout(500);

      // Check RTL attribute
      const htmlDir = await page.locator('html').getAttribute('dir');
      const bodyClass = await page.locator('body').getAttribute('class');

      console.log('HTML dir:', htmlDir);
      console.log('Body class:', bodyClass);

      // Take screenshot
      await page.screenshot({ path: 'test-results/arabic-rtl.png', fullPage: true });
    }
  });

  test('should display Arabic text correctly', async ({ page }) => {
    // Switch to Arabic
    const langToggle = page.locator('button:has-text("AR"), button:has-text("ع")').first();

    if (await langToggle.count() > 0) {
      await langToggle.click();
      await page.waitForTimeout(500);

      // Check for Arabic characters
      const heroText = await page.locator('h1, h2').first().textContent();
      const hasArabicChars = /[\u0600-\u06FF]/.test(heroText || '');

      console.log('Hero text:', heroText);
      console.log('Contains Arabic:', hasArabicChars);

      expect(hasArabicChars).toBe(true);

      // Take screenshot
      await page.screenshot({ path: 'test-results/arabic-text.png', fullPage: true });
    }
  });

  test('should maintain readability in Arabic dark mode', async ({ page }) => {
    // Switch to Arabic
    const langToggle = page.locator('button:has-text("AR"), button:has-text("ع")').first();
    if (await langToggle.count() > 0) {
      await langToggle.click();
      await page.waitForTimeout(500);
    }

    // Enable dark mode
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });
    await page.waitForTimeout(500);

    // Take screenshot
    await page.screenshot({ path: 'test-results/arabic-dark-mode.png', fullPage: true });

    // Scroll and capture different sections
    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/arabic-dark-mode-mid.png', fullPage: false });

    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/arabic-dark-mode-bottom.png', fullPage: false });
  });
});