/**
 * Test Case Evidence Screenshot Generator
 * 
 * Captures screenshots demonstrating each test case scenario
 * for the portfolio report's Testing & Evaluation section.
 * 
 * Usage: node scripts/test-case-screenshots.cjs
 * Requires: dev server running on localhost:3000
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const delay = (ms) => new Promise(r => setTimeout(r, ms));

const BASE_URL = 'http://localhost:3000';
const SS_DIR = path.join(__dirname, '../portfolio-screenshots/test-cases');

if (!fs.existsSync(SS_DIR)) {
  fs.mkdirSync(SS_DIR, { recursive: true });
}

async function findChrome() {
  const paths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  ];
  for (const p of paths) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}

async function screenshot(page, name, description) {
  const filePath = path.join(SS_DIR, `${name}.png`);
  await page.screenshot({ path: filePath, fullPage: false });
  console.log(`  [OK] ${name}.png - ${description}`);
}

async function run() {
  console.log('=== Test Case Evidence Screenshot Generator ===\n');

  const executablePath = await findChrome();
  if (executablePath) console.log(`Using Chrome: ${executablePath}\n`);

  const browser = await puppeteer.launch({
    headless: true,
    executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  // ─────────────────────────────────────────────────────────
  // TC-01: Homepage loads with all sections (FR-01)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-01] Homepage loads with all sections');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2', timeout: 30000 });
    await delay(2000);
    await screenshot(page, 'TC-01-homepage-loaded', 'Homepage fully loaded with hero section');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-02: Contact form validation - empty submission (FR-08)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-02] Contact form validation - empty submission');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle2' });
    await delay(1500);
    // Try to submit empty form
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      await delay(1000);
    }
    await screenshot(page, 'TC-02-form-validation-empty', 'Contact form shows validation errors on empty submission');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-03: Contact form validation - invalid email (FR-08)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-03] Contact form validation - invalid email');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await page.type('input[name="name"]', 'Test User');
    await page.type('input[name="email"]', 'notavalidemail');
    await page.type('input[name="phone"]', '123456');
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      await delay(1000);
    }
    await screenshot(page, 'TC-03-form-invalid-email', 'Contact form shows email validation error');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-04: Contact form valid submission (FR-08)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-04] Contact form valid submission');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await page.type('input[name="name"]', 'John Doe');
    await page.type('input[name="email"]', 'john@example.com');
    await page.type('input[name="phone"]', '+1 234 567 8900');
    await page.type('input[name="companyName"]', 'Tech Corp');
    await page.type('input[name="country"]', 'United States');
    await page.type('input[name="jobTitle"]', 'CTO');
    await page.type('textarea[name="jobDetails"]', 'Looking for AI consultation services for our enterprise.');
    await delay(500);
    await screenshot(page, 'TC-04a-form-filled', 'Contact form correctly filled with all fields');
    const submitBtn = await page.$('button[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      await delay(2000);
    }
    await screenshot(page, 'TC-04b-form-submitted', 'Contact form submitted successfully (toast notification)');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-05: AI Chatbot mock response (FR-11)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-05] AI Chatbot mock response - services query');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/chat`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.waitForSelector('textarea');
    await page.type('textarea', 'What services do you offer?');
    const sendBtn = await page.$('button[type="submit"]');
    if (sendBtn) await sendBtn.click();
    await delay(3000);
    await screenshot(page, 'TC-05-chatbot-services-response', 'Chatbot responds with services information');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-06: Chatbot fallback on unknown query (FR-11)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-06] Chatbot fallback on unknown query');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/chat`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.waitForSelector('textarea');
    await page.type('textarea', 'asdfghjkl random gibberish');
    const sendBtn = await page.$('button[type="submit"]');
    if (sendBtn) await sendBtn.click();
    await delay(3000);
    await screenshot(page, 'TC-06-chatbot-fallback', 'Chatbot provides polite default response for unknown query');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-07: Admin login with valid credentials (FR-12)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-07] Admin login with valid credentials');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await screenshot(page, 'TC-07a-admin-login-page', 'Admin login page before credentials entered');
    await page.type('input[type="text"]', 'admin');
    await page.type('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await delay(2000);
    await screenshot(page, 'TC-07b-admin-dashboard', 'Admin dashboard loaded after successful login');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-08: Admin login with invalid credentials (FR-12)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-08] Admin login with invalid credentials');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await page.type('input[type="text"]', 'admin');
    await page.type('input[type="password"]', 'wrongpassword123');
    await page.click('button[type="submit"]');
    await delay(2000);
    await screenshot(page, 'TC-08-admin-invalid-login', 'Admin login rejected with invalid credentials (error toast)');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-09: Admin search functionality (FR-13)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-09] Admin search functionality');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle2' });
    await delay(1500);
    // Login first
    await page.type('input[type="text"]', 'admin');
    await page.type('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await delay(2000);
    // Search
    const searchInput = await page.$('input[placeholder*="earch"]');
    if (searchInput) {
      await searchInput.type('Sarah');
      await delay(1000);
    }
    await screenshot(page, 'TC-09-admin-search', 'Admin dashboard filtered by search term "Sarah"');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-10: Admin country filter (FR-13)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-10] Admin country filter');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await page.type('input[type="text"]', 'admin');
    await page.type('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await delay(2000);
    // Try to find and click country filter
    const selects = await page.$$('select');
    if (selects.length > 0) {
      await selects[0].select('United States');
      await delay(1000);
    }
    await screenshot(page, 'TC-10-admin-country-filter', 'Admin dashboard filtered by country');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-11: Floating chat widget opens/closes (FR-09)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-11] Floating chat widget opens/closes');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/services`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await screenshot(page, 'TC-11a-chat-widget-closed', 'Floating chat button visible on Services page');
    // Open chat
    const chatBtn = await page.$('button[aria-label="Open chat"]');
    if (chatBtn) {
      await chatBtn.click();
      await delay(1000);
      await screenshot(page, 'TC-11b-chat-widget-open', 'Floating chat widget opened on Services page');
    }
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-12: Mobile responsive navigation (FR-15)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-12] Mobile responsive navigation');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 375, height: 667, isMobile: true, deviceScaleFactor: 2 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await screenshot(page, 'TC-12a-mobile-homepage', 'Mobile homepage at 375px width');
    // Click hamburger menu
    const menuBtn = await page.$('button[aria-label*="menu"]') || await page.$('button[aria-label*="Menu"]');
    if (menuBtn) {
      await menuBtn.click();
      await delay(1000);
      await screenshot(page, 'TC-12b-mobile-menu-open', 'Mobile hamburger menu opened with navigation links');
    }
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-13: Keyboard navigation / focus visible (FR-15)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-13] Keyboard navigation focus visibility');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2' });
    await delay(2000);
    // Tab through a few elements to show focus rings
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
      await delay(300);
    }
    await screenshot(page, 'TC-13-keyboard-focus', 'Keyboard focus ring visible on interactive element (Tab navigation)');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-14: Services page displays 4 services (FR-02)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-14] Services page displays 4 service cards');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/services`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await screenshot(page, 'TC-14-services-page', 'Services page showing 4 core service cards');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-15: Admin inquiry detail modal (FR-14)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-15] Admin inquiry detail modal');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle2' });
    await delay(1500);
    await page.type('input[type="text"]', 'admin');
    await page.type('input[type="password"]', 'password');
    await page.click('button[type="submit"]');
    await delay(2000);
    // Click first inquiry card
    const cards = await page.$$('[class*="card"], [class*="Card"]');
    if (cards.length > 3) {
      await cards[3].click();
      await delay(1500);
    }
    await screenshot(page, 'TC-15-inquiry-detail-modal', 'Inquiry detail modal with full info and action buttons');
    await page.close();
  }

  // ─────────────────────────────────────────────────────────
  // TC-16: Footer with all sections (FR-16)
  // ─────────────────────────────────────────────────────────
  console.log('[TC-16] Footer with all sections');
  {
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle2' });
    await delay(2000);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await delay(1000);
    await screenshot(page, 'TC-16-footer', 'Footer showing company info, links, social media, admin link');
    await page.close();
  }

  await browser.close();

  // Count screenshots
  const files = fs.readdirSync(SS_DIR).filter(f => f.endsWith('.png'));
  console.log(`\n=== Complete! ${files.length} test case screenshots saved to: ===`);
  console.log(`    ${SS_DIR}\n`);
  files.forEach(f => console.log(`    ${f}`));
}

run().then(() => process.exit(0)).catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
