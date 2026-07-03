/**
 * Screenshot Generator for Portfolio Report
 * 
 * This script uses Puppeteer to automatically capture screenshots
 * of all pages and features for the portfolio documentation.
 * 
 * Installation: npm install puppeteer --save-dev
 * Usage: node scripts/generate-screenshots.js
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const delay = (ms) => new Promise(r => setTimeout(r, ms));

// Configuration
const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, '../portfolio-screenshots');

// Ensure screenshot directory exists
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Pages to screenshot
const pages = [
  { name: '01-home-page', url: '/', description: 'Homepage with hero section and services' },
  { name: '02-services', url: '/services', description: 'Services page' },
  { name: '03-case-studies', url: '/case-studies', description: 'Case studies portfolio' },
  { name: '04-testimonials', url: '/testimonials', description: 'Client testimonials' },
  { name: '05-blog', url: '/blog', description: 'Blog articles' },
  { name: '06-events', url: '/events', description: 'Upcoming events' },
  { name: '07-gallery', url: '/gallery', description: 'Photo gallery' },
  { name: '08-contact', url: '/contact', description: 'Contact form' },
  { name: '09-chat', url: '/chat', description: 'AI chatbot page' },
  { name: '10-admin-login', url: '/admin', description: 'Admin login page' },
];

// Features to demonstrate
const features = [
  {
    name: '11-floating-chatbot-closed',
    url: '/',
    description: 'Floating chatbot button',
    action: async (page) => {
      await page.waitForSelector('button[aria-label="Open chat"]', { timeout: 5000 });
    }
  },
  {
    name: '12-floating-chatbot-open',
    url: '/',
    description: 'Floating chatbot opened',
    action: async (page) => {
      await page.waitForSelector('button[aria-label="Open chat"]');
      await page.click('button[aria-label="Open chat"]');
      await delay(1000);
    }
  },
  {
    name: '13-chatbot-conversation',
    url: '/chat',
    description: 'AI chatbot conversation',
    action: async (page) => {
      await page.waitForSelector('textarea');
      await page.type('textarea', 'What services do you offer?');
      await page.click('button[type="submit"]');
      await delay(3000);
    }
  },
  {
    name: '14-contact-form-filled',
    url: '/contact',
    description: 'Contact form with data',
    action: async (page) => {
      await page.waitForSelector('input[name="name"]');
      await page.type('input[name="name"]', 'John Doe');
      await page.type('input[name="email"]', 'john@example.com');
      await page.type('input[name="phone"]', '+1 234 567 8900');
      await page.type('input[name="companyName"]', 'Tech Corp');
      await page.type('input[name="country"]', 'United States');
      await page.type('input[name="jobTitle"]', 'CTO');
      await page.type('textarea[name="jobDetails"]', 'Looking for AI consultation services');
      await delay(500);
    }
  },
  {
    name: '15-admin-dashboard',
    url: '/admin',
    description: 'Admin dashboard after login',
    action: async (page) => {
      await page.waitForSelector('input[type="text"]');
      await page.type('input[type="text"]', 'admin');
      await page.type('input[type="password"]', 'password');
      await page.click('button[type="submit"]');
      await delay(2000);
    }
  },
  {
    name: '16-admin-inquiry-detail',
    url: '/admin',
    description: 'Admin inquiry detail modal',
    action: async (page) => {
      await page.waitForSelector('input[type="text"]');
      await page.type('input[type="text"]', 'admin');
      await page.type('input[type="password"]', 'password');
      await page.click('button[type="submit"]');
      await delay(2000);
      // Click first inquiry card
      const cards = await page.$$('.editorial-card');
      if (cards.length > 0) {
        await cards[0].click();
        await delay(1000);
      }
    }
  },
];

async function captureScreenshot(browser, item, isFeature = false) {
  const page = await browser.newPage();
  
  try {
    // Set viewport size
    await page.setViewport({
      width: 1920,
      height: 1080,
      deviceScaleFactor: 1,
    });

    console.log(`Navigating to: ${BASE_URL}${item.url}`);
    await page.goto(`${BASE_URL}${item.url}`, {
      waitUntil: 'networkidle2',
      timeout: 30000,
    });

    // Wait for content to load
    await delay(2000);

    // Execute custom action if provided
    if (item.action) {
      console.log(`Executing action for: ${item.name}`);
      await item.action(page);
    }

    // Take screenshot
    const screenshotPath = path.join(SCREENSHOT_DIR, `${item.name}.png`);
    await page.screenshot({
      path: screenshotPath,
      fullPage: !isFeature, // Full page for regular pages, viewport for features
    });

    console.log(`✓ Saved: ${item.name}.png - ${item.description}`);

  } catch (error) {
    console.error(`✗ Error capturing ${item.name}:`, error.message);
  } finally {
    await page.close();
  }
}

async function generateScreenshots() {
  console.log('🚀 Starting screenshot generation...\n');
  console.log(`📁 Screenshots will be saved to: ${SCREENSHOT_DIR}\n`);

  let browser;
  try {
    // Try to use system Chrome instead of downloading Chromium
    const chromePaths = [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
    ];

    let executablePath = undefined;
    for (const path of chromePaths) {
      if (fs.existsSync(path)) {
        executablePath = path;
        console.log(`✓ Found Chrome at: ${path}\n`);
        break;
      }
    }

    browser = await puppeteer.launch({
      headless: true,
      executablePath: executablePath, // Use system Chrome if found
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
    });

    console.log('📸 Capturing page screenshots...\n');
    for (const page of pages) {
      await captureScreenshot(browser, page, false);
    }

    console.log('\n📸 Capturing feature demonstrations...\n');
    for (const feature of features) {
      await captureScreenshot(browser, feature, true);
    }

    console.log('\n✅ Screenshot generation complete!');
    console.log(`📁 All screenshots saved to: ${SCREENSHOT_DIR}`);
    console.log(`📊 Total screenshots: ${pages.length + features.length}`);

  } catch (error) {
    console.error('❌ Error during screenshot generation:', error);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

// Mobile screenshots
async function generateMobileScreenshots() {
  console.log('\n📱 Generating mobile screenshots...\n');

  // Try to use system Chrome
  const chromePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
  ];

  let executablePath = undefined;
  for (const path of chromePaths) {
    if (fs.existsSync(path)) {
      executablePath = path;
      break;
    }
  }

  const browser = await puppeteer.launch({
    headless: true,
    executablePath: executablePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security'],
  });

  const mobilePages = [
    { name: 'mobile-01-home', url: '/', description: 'Mobile homepage' },
    { name: 'mobile-02-services', url: '/services', description: 'Mobile services' },
    { name: 'mobile-03-contact', url: '/contact', description: 'Mobile contact form' },
    { name: 'mobile-04-chatbot', url: '/chat', description: 'Mobile chatbot' },
  ];

  for (const item of mobilePages) {
    const page = await browser.newPage();
    
    try {
      await page.setViewport({
        width: 375,
        height: 667,
        deviceScaleFactor: 2,
        isMobile: true,
      });

      await page.goto(`${BASE_URL}${item.url}`, {
        waitUntil: 'networkidle2',
        timeout: 30000,
      });

      await delay(2000);

      const screenshotPath = path.join(SCREENSHOT_DIR, `${item.name}.png`);
      await page.screenshot({
        path: screenshotPath,
        fullPage: true,
      });

      console.log(`✓ Saved: ${item.name}.png - ${item.description}`);

    } catch (error) {
      console.error(`✗ Error capturing ${item.name}:`, error.message);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log('\n✅ Mobile screenshots complete!');
}

// Run the script
(async () => {
  await generateScreenshots();
  await generateMobileScreenshots();
  process.exit(0);
})();
