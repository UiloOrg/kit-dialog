import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('dialog：requestClose、暴露对象与挂载前关闭', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage-dialog');
  await expect(scope).toBeVisible();
  await expect(page.locator('#coverage-dialog-expose-log')).toHaveText('root=none｜popup=set');
  await expect(page.locator('#coverage-dialog-early-log')).toHaveText(
    '早关闭=1｜rootEmpty=true｜popupEmpty=true｜called=true',
  );
  await scope.scrollIntoViewIfNeeded();
  await captureStep(page, testInfo, '01-entry', {
    selector: '#coverage-dialog',
    kind: 'focus',
  });

  await page.locator('#coverage-dialog-open').click();
  const panel = page.locator('.coverage-dialog-main-panel');
  await expect(panel).toBeVisible();
  await panel.locator('#coverage-dialog-read-inside').click();
  await expect(page.locator('#coverage-dialog-expose-log')).toHaveText('root=set｜popup=set');
  await captureStep(page, testInfo, '02-open', {
    selector: '.coverage-dialog-main-panel',
    kind: 'focus',
  });

  await panel.locator('#coverage-dialog-request-close').click();
  await expect(panel).toHaveCount(0);
  await page.locator('#coverage-dialog-read-outside').click();
  await expect(page.locator('#coverage-dialog-expose-log')).toHaveText('root=none｜popup=set');
  await captureStep(page, testInfo, '03-request-closed', {
    selector: '#coverage-dialog-expose-log',
    kind: 'after',
  });

  await page.locator('#coverage-dialog-open').click();
  await expect(panel).toBeVisible();
  await panel.locator('.u-dialog__close').click();
  await expect(panel).toHaveCount(0);
  await captureStep(page, testInfo, '04-close-button', {
    selector: '#coverage-dialog-expose-log',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
