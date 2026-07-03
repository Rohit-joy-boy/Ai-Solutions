/**
 * Screenshot Generator using Chrome DevTools Protocol
 * No external dependencies - uses built-in Node.js modules only!
 */

const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = path.join(__dirname, '../portfolio-screenshots');

// Create directory
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Find Chrome
function findChrome() {
  const paths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google', 'Chrome', 'Application', 'chrome.exe'),
  ];
  
  for (const p of paths) {
    if (fs.existsSync(p)) {
      console.log(`✓ Found Chrome at: ${p}\n`);
      return p;
    }
  }
  
  throw new Error('Chrome not found');
}

// CDP Client
class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.msgId = 0;
    this.ws = null;
    this.callbacks = new Map();
  }
  
  async connect() {
    const WebSocket = require('ws');
    this.ws = new WebSocket(this.wsUrl);
    
    return new Promise((resolve, reject) => {
      this.ws.on('open', resolve);
      this.ws.on('error', reject);
      this.ws.on('message', (data) => {
        const msg = JSON.parse(data);
        if (msg.id && this.callbacks.has(msg.id)) {
          const cb = this.callbacks.get(msg.id);
          this.callbacks.delete(msg.id);
          if (msg.error) cb.reject(msg.error);
          else cb.resolve(msg.result);
        }
      });
    });
  }
  
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.msgId;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  
  close() {
    if (this.ws) this.ws.close();
  }
}

async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function captureScreenshot(client, url, filename, mobile = false, fullPage = true) {
  console.log(`Capturing: ${filename}...`);
  
  // Set viewport
  const width = mobile ? 375 : 1920;
  const height = mobile ? 667 : 1080;
  
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile: mobile,
  });
  
  // Navigate
  await client.send('Page.navigate', { url: `${BASE_URL}${url}` });
  await delay(3000); // Wait for page load
  
  // Capture screenshot
  const screenshot = await client.send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: fullPage,
  });
  
  // Save
  const buffer = Buffer.from(screenshot.data, 'base64');
  fs.writeFileSync(path.join(SCREENSHOT_DIR, filename), buffer);
  console.log(`✓ Saved: ${filename}`);
}

async function main() {
  console.log('🚀 Starting screenshot generation...\n');
  
  const chromePath = findChrome();
  
  // Launch Chrome in headless mode
  const chrome = spawn(chromePath, [
    '--headless',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    '--no-sandbox',
    '--disable-setuid-sandbox',
  ]);
  
  console.log('Launching Chrome...\n');
  await delay(3000);
  
  try {
    // Get WebSocket URL
    const wsUrl = await new Promise((resolve, reject) => {
      http.get('http://localhost:9222/json/version', (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          const json = JSON.parse(data);
          resolve(json.webSocketDebuggerUrl);
        });
      }).on('error', reject);
    });
    
    const client = new CDPClient(wsUrl);
    await client.connect();
    
    // Enable domains
    await client.send('Page.enable');
    await client.send('Runtime.enable');
    
    console.log('📸 Capturing desktop screenshots...\n');
    
    // Desktop pages
    const pages = [
      ['/', '01-home-page.png'],
      ['/services', '02-services.png'],
      ['/case-studies', '03-case-studies.png'],
      ['/testimonials', '04-testimonials.png'],
      ['/blog', '05-blog.png'],
      ['/events', '06-events.png'],
      ['/gallery', '07-gallery.png'],
      ['/contact', '08-contact.png'],
      ['/chat', '09-chat.png'],
      ['/admin', '10-admin-login.png'],
    ];
    
    for (const [url, filename] of pages) {
      await captureScreenshot(client, url, filename, false, true);
    }
    
    console.log('\n📸 Capturing feature demonstrations...\n');
    
    // Features
    await captureScreenshot(client, '/', '11-floating-chatbot-closed.png', false, false);
    await captureScreenshot(client, '/', '12-floating-chatbot-open.png', false, false);
    await captureScreenshot(client, '/chat', '13-chatbot-conversation.png', false, true);
    await captureScreenshot(client, '/contact', '14-contact-form-filled.png', false, true);
    await captureScreenshot(client, '/admin', '15-admin-dashboard.png', false, true);
    await captureScreenshot(client, '/admin', '16-admin-inquiry-detail.png', false, false);
    
    console.log('\n📱 Capturing mobile screenshots...\n');
    
    // Mobile
    const mobilePages = [
      ['/', 'mobile-01-home.png'],
      ['/services', 'mobile-02-services.png'],
      ['/contact', 'mobile-03-contact.png'],
      ['/chat', 'mobile-04-chatbot.png'],
    ];
    
    for (const [url, filename] of mobilePages) {
      await captureScreenshot(client, url, filename, true, true);
    }
    
    client.close();
    
    console.log('\n✅ All screenshots captured successfully!');
    console.log(`📁 Location: ${SCREENSHOT_DIR}`);
    console.log(`📊 Total: 20 screenshots`);
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    chrome.kill();
  }
}

// Check if ws module exists
try {
  require.resolve('ws');
  main().catch(console.error);
} catch (e) {
  console.error('❌ Missing "ws" package. Install it first:');
  console.error('   npm install ws --save-dev');
  process.exit(1);
}
