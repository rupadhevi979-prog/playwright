import { test, expect } from '../fixtures/baseFixture';

test('Verify PIM Page', async ({ loggedInPage }) => {
await loggedInPage.click('text=PIM');
await expect(loggedInPage).toHaveURL(/pim/);
});