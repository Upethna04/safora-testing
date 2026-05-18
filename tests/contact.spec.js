const { test, expect } = require('@playwright/test');

test('TC01 - Valid Contact Form Submission', async ({ page }) => {

  await page.goto('https://safora.se/en/contact.html');
  await page.waitForTimeout(5000);

  await page.fill('input[type="text"]', 'Anna Stella');
  await page.fill('input[type="email"]', 'annastella@gmail.com');
  await page.fill('input[type="tel"]', '+1234567890');
  await page.fill('textarea', 'This is a test message for the form');

  // ✅ Check fields are filled correctly
  await expect(page.locator('input[type="text"]')).toHaveValue('Anna Stella');
  await expect(page.locator('input[type="email"]')).toHaveValue('annastella@gmail.com');
  await expect(page.locator('input[type="tel"]')).toHaveValue('+1234567890');

  await page.click('button[type="submit"]');

});




test('TC02 - Empty Form Validation', async ({ page }) => {

  await page.goto('https://safora.se/en/contact.html');
  await page.waitForTimeout(5000);

  // ✅ Check all fields are empty (nothing filled)
  await expect(page.locator('input[type="text"]')).toHaveValue('');
  await expect(page.locator('input[type="email"]')).toHaveValue('');
  await expect(page.locator('input[type="tel"]')).toHaveValue('');
  await expect(page.locator('#message')).toHaveValue('');

  await page.click('button[type="submit"]');

  // ✅ Check page did NOT navigate away (form was blocked)
  await expect(page).toHaveURL('https://safora.se/en/contact.html');

});





test('TC03 - Invalid Email Validation', async ({ page }) => {

  await page.goto('https://safora.se/en/contact.html');
  await page.waitForTimeout(5000);

  await page.fill('input[type="text"]', 'Anna');
  await page.fill('input[type="email"]', 'invalid@@gmail');
  await page.fill('input[type="tel"]', '+1234567890');
  await page.fill('textarea', 'Testing invalid email here');

  // ✅ Check the bad email is actually in the field
  await expect(page.locator('input[type="email"]')).toHaveValue('invalid@@gmail');

  await page.click('button[type="submit"]');

  // ✅ Check page did NOT navigate away (form was blocked)
  await expect(page).toHaveURL('https://safora.se/en/contact.html');

});