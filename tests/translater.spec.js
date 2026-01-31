import { test, expect } from '@playwright/test';
const data = require('../test-data/test_data.json');

for(const tc of data){

    test(tc.id, async ({page}) => {
    await page.goto('https://www.swifttranslator.com/');

    const input = String(tc.input);
    const expected = typeof tc.expected === 'string' ? tc.expected.trim() : String(tc.expected);

    const inputBox = page.getByPlaceholder('Input Your Singlish Text Here.');
    await inputBox.fill(input);

    const outputBox = page.locator(
        'div.whitespace-pre-wrap.overflow-y-auto.flex-grow.bg-slate-50'
    );

    // Wait for translation to complete - output should not be empty
    await expect(outputBox).not.toBeEmpty({ timeout: 10000 });
    
    // Get the actual output and verify
    const output = await outputBox.textContent();
    expect(output.trim()).toBe(expected);
    });
}