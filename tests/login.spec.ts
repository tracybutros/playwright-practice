import { test, expect } from './fixtures';
import { HeaderPage } from './pages/HeaderPage';

test('valid login redirects to /secure', async ({ loginPage, page }) => {
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(page).toHaveURL(/\/secure/);
});

const invalidCases = [
  { username: 'baduser', password: 'SuperSecretPassword!', error: 'Your username is invalid!' },
  { username: 'tomsmith', password: 'wrongpassword', error: 'Your password is invalid!' },
  { username: '', password: '', error: 'Your username is invalid!' },
];

for (const { username, password, error } of invalidCases) {
  test(`invalid login: ${username || '(empty)'}`, async ({ loginPage }) => {
    await loginPage.login(username, password);
    const msg = await loginPage.getErrorMessage();
    expect(msg).toContain(error);
  });
}

test('get header text after login', async ({ loginPage, page }) => {
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  const headerPage = new HeaderPage(page);
  const heading = await headerPage.getHeadingText();
  expect(heading).toContain('Secure Area');
});
