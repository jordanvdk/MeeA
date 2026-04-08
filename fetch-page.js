#!/usr/bin/env node
// fetch-page.js - Fetch pages that block normal scrapers using patchright + real Chrome
// Usage: node fetch-page.js <url> [--headless]
//
// By default runs with a visible browser window (best bypass rate).
// Pass --headless for sites that don't require it (faster, no window).

const { chromium } = require('patchright');

async function fetchPage(url, headless) {
  const browser = await chromium.launch({
    headless,
    channel: 'chrome', // Use real Chrome install — much harder to detect than bundled Chromium
  });

  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    locale: 'en-US',
    timezoneId: 'America/Los_Angeles',
  });

  const page = await context.newPage();

  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    // Wait for JS-heavy pages to finish rendering
    await page.waitForTimeout(2000);
    const content = await page.innerText('body');
    console.log(content);
  } finally {
    await browser.close();
  }
}

const args = process.argv.slice(2);
const url = args.find(a => !a.startsWith('--'));
const headless = args.includes('--headless');

if (!url) {
  console.error('Usage: node fetch-page.js <url> [--headless]');
  process.exit(1);
}

fetchPage(url, headless).catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
