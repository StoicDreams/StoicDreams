import { readFile } from 'node:fs/promises';
import { test, expect, openPage, signIn } from '../support/site.mjs';

// The rest of the account page is tested in tests/unit/account.test.mjs. Saving a file needs a real browser.
test('app-account-data saves the account\'s data as a JSON file', async ({ page }) => {
    await signIn(page, 1);
    const data = { account: { name: 'Alex', email: 'alex@example.com' }, visits: [] };
    await page.route('https://api.myfi.ws/user/data', route => route.fulfill({
        status: 200, contentType: 'application/json', body: JSON.stringify(data),
        headers: { 'access-control-allow-origin': route.request().headers().origin || '*', 'access-control-allow-credentials': 'true', 'access-control-allow-headers': 'content-type,x-cookie-age' },
    }));
    await openPage(page, '/account');
    await page.locator('webui-tabs webui-button[slot="tabs"]', { hasText: 'My Data' }).click();
    await page.locator('app-account-data webui-button').click();
    const dialog = page.locator('webui-dialogs');
    await dialog.locator('webui-input-text[name="password"] input').fill('a-test-password-not-real');
    const download = page.waitForEvent('download');
    await dialog.locator('#dlg-confirm').click();
    const file = await download;
    expect(file.suggestedFilename()).toMatch(/^stoic-dreams-data-.+\.json$/);
    expect(JSON.parse(await readFile(await file.path(), 'utf8'))).toEqual(data);
});
