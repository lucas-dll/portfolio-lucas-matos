import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.test.mjs',
  use: {
    baseURL: 'http://127.0.0.1:4178/portfolio-lucas-matos/',
    launchOptions: { executablePath: process.env.CHROME_PATH },
  },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4178 --strictPort',
    url: 'http://127.0.0.1:4178/portfolio-lucas-matos/',
  },
})
