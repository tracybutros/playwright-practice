import { test, expect } from './fixtures';
import { HeaderPage } from './pages/HeaderPage';

test('valid login redirects to /secure', async ({ loginPage, page }) => {
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(page).toHaveURL(/\/secure/);
});

test('invalid login shows error message', async ({ loginPage }) => {
  await loginPage.login('baduser', 'badpassword');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Your username is invalid!');
});

test('get header text after login', async ({ loginPage, page }) => {
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  const headerPage = new HeaderPage(page);
  const heading = await headerPage.getHeadingText();
  expect(heading).toContain('Secure Area');
});
