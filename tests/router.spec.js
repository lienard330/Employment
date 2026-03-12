const { test, expect } = require('@playwright/test');
const BASE = 'http://localhost:3000';

test('Router: fresh context visit seeker dashboard when logged out', async ({ browser }) => {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(BASE + '/seeker/dashboard.html', { waitUntil: 'networkidle' });
  const url = page.url();
  const atLogin = url.includes('login');
  console.log('Final URL:', url);
  expect(atLogin).toBe(true);
  await ctx.close();
});
