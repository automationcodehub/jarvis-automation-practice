import { defineConfig } from '@playwright/test';

const layouts = [
  { name: 'mobile', use: { viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true } },
  { name: 'tablet', use: { viewport: { width: 768, height: 1024 }, hasTouch: true } },
  { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } }
];
const browserName = process.env.JARVIS_BROWSER || 'chromium';

export default defineConfig({
  testDir: './tests/browser',
  workers: process.env.CI ? 1 : 3,
  forbidOnly: Boolean(process.env.CI),
  reporter: 'list',
  use: {
    browserName,
    channel: process.env.JARVIS_BROWSER_CHANNEL || undefined,
    trace: 'retain-on-failure'
  },
  projects: layouts.flatMap(layout => ['light', 'dark'].map(colorScheme => ({
    name: layout.name + '-' + colorScheme,
    use: { ...layout.use, isMobile: browserName !== 'firefox' && layout.use.isMobile, colorScheme }
  })))
});
