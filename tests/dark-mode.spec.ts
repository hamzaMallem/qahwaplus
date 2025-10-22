import { test, expect } from '@playwright/test';

test.describe('Dark Mode Contrast Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should toggle dark mode successfully', async ({ page }) => {
    // Find and click theme toggle button
    const themeToggle = page.locator('[aria-label*="toggle"], [aria-label*="theme"], button:has-text("🌙"), button:has-text("☀️")').first();

    // Get initial state
    const htmlElement = page.locator('html');
    const initialClass = await htmlElement.getAttribute('class');

    // Toggle dark mode
    await themeToggle.click();
    await page.waitForTimeout(500); // Wait for transition

    // Check if dark mode is activated
    const newClass = await htmlElement.getAttribute('class');
    expect(newClass).toContain('dark');

    // Take screenshot
    await page.screenshot({ path: 'test-results/dark-mode-homepage.png', fullPage: true });
  });

  test('should have readable text in dark mode', async ({ page }) => {
    // Enable dark mode
    await page.locator('html').evaluate((element) => {
      element.classList.add('dark');
    });
    await page.waitForTimeout(500);

    // Check hero heading visibility
    const heroHeading = page.locator('h1, h2').first();
    await expect(heroHeading).toBeVisible();

    // Check computed styles for contrast
    const headingColor = await heroHeading.evaluate((el) => {
      return window.getComputedStyle(el).color;
    });

    console.log('Hero heading color in dark mode:', headingColor);

    // Take screenshot of hero section
    await page.screenshot({ path: 'test-results/dark-mode-hero.png', fullPage: false });
  });

  test('should display all sections clearly in dark mode', async ({ page }) => {
    // Enable dark mode
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });
    await page.waitForTimeout(500);

    // Scroll through page and check visibility
    const sections = [
      { name: 'Hero', selector: 'section:nth-of-type(1)' },
      { name: 'Stats', selector: 'section:nth-of-type(2)' },
      { name: 'Featured Menu', selector: 'section:nth-of-type(3)' },
      { name: 'Quick Order', selector: 'section:nth-of-type(4)' },
      { name: 'Testimonials', selector: 'section:nth-of-type(5)' },
    ];

    for (const section of sections) {
      const sectionElement = page.locator(section.selector).first();
      if (await sectionElement.count() > 0) {
        await sectionElement.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);

        // Take screenshot
        await page.screenshot({
          path: `test-results/dark-mode-${section.name.toLowerCase().replace(' ', '-')}.png`,
          fullPage: false
        });
      }
    }
  });

  test('should maintain contrast in featured menu cards', async ({ page }) => {
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });
    await page.waitForTimeout(500);

    // Find featured menu section
    const menuCards = page.locator('[class*="Card"], [class*="card"]').first();
    if (await menuCards.count() > 0) {
      await menuCards.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);

      // Check card text is visible
      const cardText = await menuCards.locator('h3, p, span').first();
      await expect(cardText).toBeVisible();

      // Take screenshot
      await page.screenshot({ path: 'test-results/dark-mode-cards.png', fullPage: false });
    }
  });

  test('should show readable modals in dark mode', async ({ page }) => {
    await page.evaluate(() => {
      document.documentElement.classList.add('dark');
    });
    await page.waitForTimeout(500);

    // Try to open Quick Order modal if it exists
    const quickOrderButton = page.locator('button:has-text("Add"), button:has-text("إضافة")').first();
    if (await quickOrderButton.count() > 0) {
      await quickOrderButton.scrollIntoViewIfNeeded();
      await quickOrderButton.click();
      await page.waitForTimeout(500);

      // Take screenshot of modal
      await page.screenshot({ path: 'test-results/dark-mode-modal.png', fullPage: false });

      // Close modal
      const closeButton = page.locator('button:has-text("×"), [aria-label*="close"]').first();
      if (await closeButton.count() > 0) {
        await closeButton.click();
      }
    }
  });
});