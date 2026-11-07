import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('dialog：渲染并挂到类型容器', async ({ page }, testInfo) => {
  await page.goto('/');
  await expect(page.locator('.u-dialog')).toBeVisible();
  await expect(page.locator('.uilo-overlay-container--dialog')).toHaveCount(1);
  await captureStep(page, testInfo, '01-entry', { selector: '.u-dialog', kind: 'focus' });
});
