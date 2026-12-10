import { defineConfig, devices } from '@playwright/test';

// 确保本地回环测试不受宿主机系统 HTTP 代理变量影响
delete process.env.http_proxy;
delete process.env.https_proxy;
delete process.env.HTTP_PROXY;
delete process.env.HTTPS_PROXY;
process.env.NO_PROXY = '127.0.0.1,localhost';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4179',
    trace: 'off'
  },
  projects: [
    {
      name: 'desktop-chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } }
    },
    {
      name: 'mobile-320',
      use: { ...devices['Pixel 7'], viewport: { width: 320, height: 640 } }
    }
  ],
  webServer: {
    command: 'node scripts/serve-build.mjs',
    url: 'http://127.0.0.1:4179',
    reuseExistingServer: true,
    timeout: 30000
  }
});
