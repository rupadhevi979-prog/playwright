import { defineConfig } from '@playwright/test';
export default defineConfig({
retries: 2,
reporter: [
['list'],
['allure-playwright', { outputFolder: 'allure-results' }]
],
use: {
headless: true,
screenshot: 'only-on-failure',
trace: 'on-first-retry',
},
});
