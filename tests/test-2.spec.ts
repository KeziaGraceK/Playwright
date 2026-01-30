import { test, expect } from '@playwright/test';

// //test('test', async ({ page }) => {
//   await page.goto('https://demoqa.com/automation-practice-form');
//   await page.getByRole('textbox', { name: 'First Name' }).click();
//   await page.getByRole('textbox', { name: 'First Name' }).fill('gabriel');
//   await page.getByRole('textbox', { name: 'Last Name' }).click();
//   await page.getByRole('textbox', { name: 'Last Name' }).fill('hector');
//   await page.getByRole('textbox', { name: 'name@example.com' }).click();
//   await page.getByRole('textbox', { name: 'name@example.com' }).fill('gab@gmail.com');
//   await page.getByText('Male', { exact: true }).click();
//   await page.getByRole('button', { name: 'Submit' }).click();
//   await page.getByRole('textbox', { name: 'Mobile Number' }).click();
//   await page.getByRole('textbox', { name: 'Mobile Number' }).fill('8939300788');
//   await page.getByRole('button', { name: 'Submit' }).click();
//   await page.getByRole('dialog', { name: 'Thanks for submitting the form' }).click();
// });
test('Forms: Practice Form submit and assert modal', async ({ page }) => {
    await page.goto('https://demoqa.com/automation-practice-form');
    // Hide the floating ad banner if present
    await page.evaluate(() => {
      const ad = document.getElementById('fixedban');
      if (ad) ad.style.display = 'none';
    });

    await page.fill('#firstName', 'John');
    await page.fill('#lastName', 'Doe');
    await page.fill('#userEmail', 'john.doe@test.com');
      await page.getByText('Male', { exact: true }).click();

    // await page.check('input[value="Male"]');
    await page.fill('#userNumber', '99529445458404');

    await page.click('#submit');

    const modal = page.locator('.modal-content');
    await expect(modal).toBeVisible();
    await expect(modal).toContainText('Thanks for submitting the form');
    await expect(modal).toContainText('John Doe');
    await expect(modal).toContainText('john.doe@test.com');
  }); 