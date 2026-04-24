import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

export const test = base.extend({
loggedInPage: async ({ page }, use) => {
const login = new LoginPage(page);
const dashboard = new DashboardPage(page);

await login.goto();
await login.login('Admin', 'admin123');
await dashboard.verifyDashboard();

await use(page);

await dashboard.logout();
}
});

export const expect = test.expect;