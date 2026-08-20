import { test } from '@playwright/test';

test('Validate the file', async ({ page }) => {
  await page.goto('https://www.naatusakkarai.com/');
  });