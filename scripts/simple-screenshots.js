/**
 * Simple Screenshot Generator using playwright-core
 * Uses your system Chrome installation - no downloads needed!
 */

const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, '../portfolio-screenshots');

// Create directory
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Find Chrome executable
function findChrome() {
  const paths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
  ];
  
  for (const p of paths) {
    if (fs.existsSync(p)) {
      console.log(`✓ Found Chrome at: ${p}\n`);
      return p;
    }
  }
  
  throw new Error('Chrome not found. Please install Google Chrome.');
}

const pages = [
  { name: '01-home-page', url: '/' },
  { name: '02-services', url: '/services' },
  { name: '03-case-studies', url: '/case-studies' },
  { name: '04-testimonials', url: '/testimonials' },
  { name: '05-blog', url: '/blog' },
  { name: '06-events', url: '/events' },
  { name: '07-gallery', url: '/gallery' },
  { name: '08-contact', url: '/contact' },
  { name: '09-chat', url: '/chat' },
  { name: '10-admin-login', url: '/admin' },
];

async function captureDesktopScreenshots(browser) {
  console.log('📸 Capturing desktop screenshots...\n');
  
  for (const item of pages) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    console.log(`Capturing: ${item.name}...`);
    await page.goto(`${BASE_URL}${item.url}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `${item.name}.png`),
      fullPage: true,
    });
    
    console.log(`✓ Saved: ${item.name}.png`);
    await page.close();
  }
}

async function captureFeatureScreenshots(browser) {
  console.log('\n📸 Capturing feature demonstrations...\n');
  
  // 11. Floating chatbot closed
  const page1 = await browser.newPage();
  await page1.setViewportSize({ width: 1920, height: 1080 });
  await page1.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page1.waitForTimeout(2000);
  await page1.screenshot({
    path: path.join(SCREENSHOT_DIR, '11-floating-chatbot-closed.png'),
  });
  console.log('✓ Saved: 11-floating-chatbot-closed.png');
  await page1.close();
  
  // 12. Floating chatbot open
  const page2 = await browser.newPage();
  await page2.setViewportSize({ width: 1920, height: 1080 });
  await page2.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page2.waitForTimeout(2000);
  try {
    await page2.click('button:has-text("Chat")', { timeout: 5000 });
    await page2.waitForTimeout(1000);
  } catch (e) {
    console.log('Note: Chatbot button not found, capturing anyway');
  }
  await page2.screenshot({
    path: path.join(SCREENSHOT_DIR, '12-floating-chatbot-open.png'),
  });
  console.log('✓ Saved: 12-floating-chatbot-open.png');
  await page2.close();
  
  // 13. Chatbot conversation
  const page3 = await browser.newPage();
  await page3.setViewportSize({ width: 1920, height: 1080 });
  await page3.goto(`${BASE_URL}/chat`, { waitUntil: 'networkidle' });
  await page3.waitForTimeout(2000);
  try {
    await page3.fill('textarea', 'What services do you offer?');
    await page3.click('button[type="submit"]');
    await page3.waitForTimeout(3000);
  } catch (e) {
    console.log('Note: Chat interaction failed, capturing anyway');
  }
  await page3.screenshot({
    path: path.join(SCREENSHOT_DIR, '13-chatbot-conversation.png'),
    fullPage: true,
  });
  console.log('✓ Saved: 13-chatbot-conversation.png');
  await page3.close();
  
  // 14. Contact form filled
  const page4 = await browser.newPage();
  await page4.setViewportSize({ width: 1920, height: 1080 });
  await page4.goto(`${BASE_URL}/contact`, { waitUntil: 'networkidle' });
  await page4.waitForTimeout(2000);
  try {
    await page4.fill('input[name="name"]', 'John Doe');
    await page4.fill('input[name="email"]', 'john@example.com');
    await page4.fill('input[name="phone"]', '+1 234 567 8900');
    await page4.fill('input[name="companyName"]', 'Tech Corp');
    await page4.fill('input[name="country"]', 'United States');
    await page4.fill('input[name="jobTitle"]', 'CTO');
    await page4.fill('textarea[name="jobDetails"]', 'Looking for AI consultation services');
    await page4.waitForTimeout(500);
  } catch (e) {
    console.log('Note: Form filling failed, capturing anyway');
  }
  await page4.screenshot({
    path: path.join(SCREENSHOT_DIR, '14-contact-form-filled.png'),
    fullPage: true,
  });
  console.log('✓ Saved: 14-contact-form-filled.png');
  await page4.close();
  
  // 15. Admin dashboard
  const page5 = await browser.newPage();
  await page5.setViewportSize({ width: 1920, height: 1080 });
  await page5.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
  await page5.waitForTimeout(2000);
  try {
    await page5.fill('input[type="text"]', 'admin');
    await page5.fill('input[type="password"]', 'password');
    await page5.click('button[type="submit"]');
    await page5.waitForTimeout(2000);
  } catch (e) {
    console.log('Note: Admin login failed, capturing anyway');
  }
  await page5.screenshot({
    path: path.join(SCREENSHOT_DIR, '15-admin-dashboard.png'),
    fullPage: true,
  });
  console.log('✓ Saved: 15-admin-dashboard.png');
  await page5.close();
  
  // 16. Admin inquiry detail
  const page6 = await browser.newPage();
  await page6.setViewportSize({ width: 1920, height: 1080 });
  await page6.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
  await page6.waitForTimeout(2000);
  try {
    await page6.fill('input[type="text"]', 'admin');
    await page6.fill('input[type="password"]', 'password');
    await page6.click('button[type="submit"]');
    await page6.waitForTimeout(2000);
    await page6.click('.editorial-card', { timeout: 5000 });
    await page6.waitForTimeout(1000);
  } catch (e) {
    console.log('Note: Inquiry modal interaction failed, capturing anyway');
  }
  await page6.screenshot({
    path: path.join(SCREENSHOT_DIR, '16-admin-inquiry-detail.png'),
  });
  console.log('✓ Saved: 16-admin-inquiry-detail.png');
  await page6.close();
}

async function captureMobileScreenshots(browser) {
  console.log('\n📱 Capturing mobile screenshots...\n');
  
  const mobilePages = [
    { name: 'mobile-01-home', url: '/' },
    { name: 'mobile-02-services', url: '/services' },
    { name: 'mobile-03-contact', url: '/contact' },
    { name: 'mobile-04-chatbot', url: '/chat' },
  ];
  
  for (const item of mobilePages) {
    const page = await browser.newPage();
    await page.setViewportSize({ width: 375, height: 667 });
    
    console.log(`Capturing: ${item.name}...`);
    await page.goto(`${BASE_URL}${item.url}`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    
    await page.screenshot({
      path: path.join(SCREENSHOT_DIR, `${item.name}.png`),
      fullPage: true,
    });
    
    console.log(`✓ Saved: ${item.name}.png`);
    await page.close();
  }
}

async function main() {
  console.log('🚀 Starting screenshot generation...\n');
  console.log(`📁 Screenshots will be saved to: ${SCREENSHOT_DIR}\n`);
  
  const chromePath = findChrome();
  
  const browser = await chromium.launch({
    executablePath: chromePath,
    headless: true,
  });
  
  try {
    await captureDesktopScreenshots(browser);
    await captureFeatureScreenshots(browser);
    await captureMobileScreenshots(browser);
    
    console.log('\n✅ All screenshots captured successfully!');
    console.log(`📁 Location: ${SCREENSHOT_DIR}`);
    console.log(`📊 Total: 20 screenshots`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
