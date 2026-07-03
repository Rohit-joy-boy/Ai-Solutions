# Screenshot Generation for Portfolio Report

This directory contains scripts for automatically generating screenshots of all website pages and features for the portfolio documentation.

## Installation

First, install Puppeteer (this may take a few minutes as it downloads Chromium):

```bash
npm install puppeteer --save-dev
```

If you encounter certificate errors on Windows, try:
```bash
npm install puppeteer --save-dev --legacy-peer-deps
```

Or set npm to use http instead of https:
```bash
npm config set strict-ssl false
npm install puppeteer --save-dev
npm config set strict-ssl true
```

## Usage

### Step 1: Start the Development Server

Make sure your development server is running:
```bash
npm run dev
```

The website should be accessible at http://localhost:3000

### Step 2: Generate Screenshots

In a new terminal, run:
```bash
node scripts/generate-screenshots.js
```

### Step 3: View Screenshots

Screenshots will be saved to `portfolio-screenshots/` directory with organized naming:

**Page Screenshots (Desktop 1920x1080):**
- `01-home-page.png` - Homepage
- `02-services.png` - Services page
- `03-case-studies.png` - Case studies
- `04-testimonials.png` - Testimonials
- `05-blog.png` - Blog articles
- `06-events.png` - Events
- `07-gallery.png` - Gallery
- `08-contact.png` - Contact form
- `09-chat.png` - AI chat page
- `10-admin-login.png` - Admin login

**Feature Demonstrations:**
- `11-floating-chatbot-closed.png` - Chat button
- `12-floating-chatbot-open.png` - Chat opened
- `13-chatbot-conversation.png` - Chat with AI
- `14-contact-form-filled.png` - Form filled
- `15-admin-dashboard.png` - Dashboard
- `16-admin-inquiry-detail.png` - Inquiry modal

**Mobile Screenshots (375x667):**
- `mobile-01-home.png` - Mobile homepage
- `mobile-02-services.png` - Mobile services
- `mobile-03-contact.png` - Mobile contact
- `mobile-04-chatbot.png` - Mobile chatbot

## Script Features

- ✅ Automated navigation to all pages
- ✅ Waits for content to load
- ✅ Executes interactions (clicking, typing)
- ✅ Captures full-page screenshots
- ✅ Generates both desktop and mobile views
- ✅ Creates organized file naming
- ✅ Provides progress feedback

## Customization

### Add More Pages

Edit `generate-screenshots.js` and add to the `pages` array:

```javascript
const pages = [
  // ... existing pages
  { name: '17-my-page', url: '/my-page', description: 'My custom page' },
];
```

### Add Interactive Features

Add to the `features` array with custom actions:

```javascript
const features = [
  // ... existing features
  {
    name: '18-my-feature',
    url: '/page',
    description: 'My feature demo',
    action: async (page) => {
      await page.click('.my-button');
      await page.waitForTimeout(1000);
    }
  },
];
```

### Change Screenshot Quality

Modify viewport settings in the script:

```javascript
await page.setViewport({
  width: 1920,
  height: 1080,
  deviceScaleFactor: 2, // Change to 1 for smaller files
});
```

## Troubleshooting

### Error: "Protocol error: Connection closed"
- Make sure the dev server is running
- Check that http://localhost:3000 is accessible
- Try increasing timeout values in the script

### Error: "Chromium not found"
- Run `npm install puppeteer --save-dev` again
- Check node_modules/puppeteer/.local-chromium/ exists

### Screenshots are blank
- Increase `waitForTimeout` values
- Add more specific `waitForSelector` calls
- Check browser console for errors

### Certificate errors during installation
```bash
npm config set strict-ssl false
npm install puppeteer --save-dev
npm config set strict-ssl true
```

## Manual Alternative

If automated screenshots don't work, you can take manual screenshots:

1. Open browser dev tools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select viewport size
4. Navigate to each page
5. Take screenshot (Windows: Win+Shift+S)

## File Output

All screenshots are saved to:
```
portfolio-screenshots/
├── 01-home-page.png
├── 02-services.png
├── ...
├── mobile-01-home.png
└── mobile-02-services.png
```

Use these images in your portfolio report, presentation, or documentation.

## Tips

- Run screenshot generation after all features are complete
- Review screenshots before submission
- Keep screenshots organized with consistent naming
- Consider creating a separate folder for different versions
- Compress screenshots if file size is an issue

## Integration with Portfolio Report

The generated screenshots are referenced in `PORTFOLIO_REPORT.md` under Section 8: Screenshots & Demonstrations.

Each screenshot should clearly show:
- ✅ Page layout and design
- ✅ Interactive features
- ✅ Responsive behavior
- ✅ User workflows
- ✅ System functionality
