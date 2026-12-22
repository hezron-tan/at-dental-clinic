import { test as base, expect } from '@playwright/test';
import { PublicPage } from '../pages';

type BaseFixtures = {
  /** Page object for the public marketing site. */
  publicPage: PublicPage;
};

export const test = base.extend<BaseFixtures>({
  publicPage: async ({ page }, use) => {
    await use(new PublicPage(page));
  }
});

export { expect };