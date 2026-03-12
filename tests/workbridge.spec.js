// @ts-check
const { test, expect } = require('@playwright/test');

const BASE = 'http://localhost:3000';

test('Landing pages load', async ({ page }) => {
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle(/WorkBridge/);
  await page.goto(BASE + '/jobs.html', { waitUntil: 'networkidle' });
  await page.goto(BASE + '/companies.html', { waitUntil: 'networkidle' });
  await page.goto(BASE + '/job-detail.html?id=j1', { waitUntil: 'networkidle' });
  await page.goto(BASE + '/company-detail.html?id=c1', { waitUntil: 'networkidle' });
  if (errors.length) console.log('Errors:', errors);
  expect(errors).toHaveLength(0);
});

test('Login seeker redirects to seeker dashboard', async ({ page }) => {
  await page.goto(BASE + '/auth/login.html', { waitUntil: 'networkidle' });
  await page.fill('input[name="email"]', 'seeker@demo.com');
  await page.fill('input[name="password"]', 'demo123');
  await page.click('button[type="submit"]');
  await page.waitForURL(/\/seeker\/dashboard\.html/, { timeout: 5000 });
});

test('Router: logged out access to seeker dashboard', async ({ page }) => {
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.clear());
  await page.goto(BASE + '/seeker/dashboard.html', { waitUntil: 'networkidle' });
  const url = page.url();
  const atLogin = url.includes('login.html');
  expect(atLogin).toBe(true);
});
