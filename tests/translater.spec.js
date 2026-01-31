import { test, expect } from '@playwright/test';
const data = require('../test-data/test_data.json');

for(const tc of data){
    test(tc.id, async ({page}) => {
        await page.goto('https://www.swifttranslator.com/');

        const input = String(tc.input);
        const expected = typeof tc.expected === 'string' ? tc.expected.trim() : String(tc.expected);

        const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
        await inputBox.clear();
        await inputBox.fill(input);

        // Wait a moment for the translation to process
        await page.waitForTimeout(2000);

        // Try multiple possible selectors for the output box
        const outputBox = page.locator(
            'div.whitespace-pre-wrap.overflow-y-auto.flex-grow, div.whitespace-pre-wrap.overflow-y-auto, textarea[readonly], div[contenteditable="false"]'
        ).first();

        // Wait for translation to complete - output should have content
        await expect(outputBox).toHaveText(/.+/, { timeout: 15000 });
        
        // Get the actual output and verify
        const output = await outputBox.textContent();
        expect(output.trim()).toBe(expected);
    });
}

test('Pos_UI_0001', async ({ page }) => {
    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
    const outputBox = page.locator('div.whitespace-pre-wrap.overflow-y-auto.flex-grow, div.whitespace-pre-wrap.overflow-y-auto').first();

    await inputBox.clear();
    await inputBox.type('mama gedhara yanavaa. Oyaata puLuvandha enna maath ekka yanna. api maathara bus ekee yamu.', { delay: 200 });

    // Wait for output to have content (with timeout)
    await expect(outputBox).toHaveText(/.+/, { timeout: 15000 });
});