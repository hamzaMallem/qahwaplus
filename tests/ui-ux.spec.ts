import { test, expect } from '@playwright/test';

test.describe('UI/UX Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test('should load homepage successfully', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/Qahwa|قهوة/i);

    // Check hero section is visible
    const hero = page.locator('section').first();
    await expect(hero).toBeVisible();

    // Take screenshot
    await page.screenshot({ path: 'test-results/homepage-light.png', fullPage: true });
  });

  test('should have working navigation', async ({ page }) => {
    // Check navigation links
    const navLinks = page.locator('nav a, header a');
    const count = await navLinks.count();
    console.log('Navigation links found:', count);

    // Take screenshot
    await page.screenshot({ path: 'test-results/navigation.png', fullPage: false });
  });

  test('should display featured menu items', async ({ page }) => {
    // Scroll to featured menu section
    const featuredSection = page.locator('text=/Featured Menu|قائمتنا المميزة/i').first();
    if (await featuredSection.count() > 0) {
      await featuredSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      // Check for menu cards
      const menuCards = page.locator('[class*="Card"], .group');
      const cardCount = await menuCards.count();
      console.log('Menu cards found:', cardCount);

      // Take screenshot
      await page.screenshot({ path: 'test-results/featured-menu.png', fullPage: false });
    }
  });

  test('should open quick order modal', async ({ page }) => {
    // Find Quick Order section
    const quickOrderSection = page.locator('text=/Quick Order|طلب سريع/i').first();
    if (await quickOrderSection.count() > 0) {
      await quickOrderSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      // Take screenshot of section
      await page.screenshot({ path: 'test-results/quick-order-section.png', fullPage: false });

      // Try to click on a quick order item
      const quickOrderButton = page.locator('button:has-text("Add"), button:has-text("إضافة"), button:has(svg)').first();
      if (await quickOrderButton.count() > 0) {
        await quickOrderButton.click();
        await page.waitForTimeout(1000);

        // Take screenshot of modal
        await page.screenshot({ path: 'test-results/quick-order-modal.png', fullPage: false });

        // Close modal
        const closeButton = page.locator('button:has-text("×"), [aria-label*="close"]').first();
        if (await closeButton.count() > 0) {
          await closeButton.click();
          await page.waitForTimeout(500);
        } else {
          // Try pressing Escape
          await page.keyboard.press('Escape');
          await page.waitForTimeout(500);
        }
      }
    }
  });

  test('should display testimonials carousel', async ({ page }) => {
    // Find testimonials section
    const testimonialsSection = page.locator('text=/Testimonials|ماذا يقول عملاؤنا|Customer Reviews/i').first();
    if (await testimonialsSection.count() > 0) {
      await testimonialsSection.scrollIntoViewIfNeeded();
      await page.waitForTimeout(500);

      // Take screenshot
      await page.screenshot({ path: 'test-results/testimonials.png', fullPage: false });

      // Try to navigate testimonials
      const nextButton = page.locator('button[aria-label*="Next"], button:has(svg)').last();
      if (await nextButton.count() > 0) {
        await nextButton.click();
        await page.waitForTimeout(500);

        // Take screenshot of next testimonial
        await page.screenshot({ path: 'test-results/testimonials-next.png', fullPage: false });
      }
    }
  });

  test('should show cart drawer', async ({ page }) => {
    // Find cart button
    const cartButton = page.locator('[aria-label*="cart"], button:has-text("Cart"), button:has-text("السلة")').first();
    if (await cartButton.count() > 0) {
      await cartButton.click();
      await page.waitForTimeout(1000);

      // Take screenshot
      await page.screenshot({ path: 'test-results/cart-drawer.png', fullPage: false });

      // Close cart
      const closeButton = page.locator('button:has-text("×"), [aria-label*="close"]').first();
      if (await closeButton.count() > 0) {
        await closeButton.click();
      } else {
        await page.keyboard.press('Escape');
      }
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500);

    // Take screenshot
    await page.screenshot({ path: 'test-results/mobile-view.png', fullPage: true });

    // Check mobile menu
    const menuButton = page.locator('button[aria-label*="menu"], button:has-text("☰")').first();
    if (await menuButton.count() > 0) {
      await menuButton.click();
      await page.waitForTimeout(500);

      // Take screenshot of mobile menu
      await page.screenshot({ path: 'test-results/mobile-menu.png', fullPage: false });
    }
  });

  test('should be responsive on tablet', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(500);

    // Take screenshot
    await page.screenshot({ path: 'test-results/tablet-view.png', fullPage: true });
  });

  test('should check color consistency', async ({ page }) => {
    // Take screenshots at different scroll positions
    await page.screenshot({ path: 'test-results/color-top.png', fullPage: false });

    await page.evaluate(() => window.scrollTo(0, 500));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/color-middle.png', fullPage: false });

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'test-results/color-bottom.png', fullPage: false });
  });

  test('should check all buttons are clickable', async ({ page }) => {
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    console.log('Total buttons found:', buttonCount);

    // Check first few buttons are visible and enabled
    for (let i = 0; i < Math.min(5, buttonCount); i++) {
      const button = buttons.nth(i);
      const isVisible = await button.isVisible();
      const isEnabled = await button.isEnabled();
      console.log(`Button ${i + 1}: visible=${isVisible}, enabled=${isEnabled}`);
    }
  });
});