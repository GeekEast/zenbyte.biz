import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'
export default defineConfig({
  testDir: './tests',
  testMatch: '*.spec.ts',
  timeout: 45_000,
  workers: 2,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    actionTimeout: 10_000,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'pnpm preview --quiet',
    env: { HOST: '127.0.0.1', PORT: '4173' },
    url: baseURL,
    reuseExistingServer: false,
  },
})
