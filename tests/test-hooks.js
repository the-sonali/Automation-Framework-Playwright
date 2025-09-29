import './test-hooks';
import { test } from '@playwright/test';
import fs from 'fs';

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    fs.mkdirSync('screenshots', { recursive: true });
    const fileName = testInfo.title.replace(/\s+/g, '_').replace(/[^\w]/g, '') + '.png';
    await page.screenshot({ path: `screenshots/${fileName}` });
  }
}); 