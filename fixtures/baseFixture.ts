import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import testData from './testData.json';

type MyFixtures = {
  loggedInPage: void;
};

export const test = base.extend<MyFixtures>({
  loggedInPage: [
    async ({ page }, use) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();

      await loginPage.login(
        testData.users.validUser.username,
        testData.users.validUser.password
      );

      await use();
    },
    { auto: true },
  ],
});

export { expect };