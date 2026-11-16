// Testes de navegador do hub. Sobem a app local (node app/src/server.mjs) numa porta própria
// e usam o Google Chrome instalado, sem baixar navegador.
import { defineConfig } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 8801);

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  // As telas carregam React e fontes por CDN; a rede externa às vezes atrasa. Uma nova tentativa cobre isso,
  // e uma falha de verdade falha de novo.
  retries: process.env.CI ? 2 : 1,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    channel: 'chrome',
    navigationTimeout: 45_000,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    // O onboarding é mobile: 375 px. As variantes desktop (device: "desktop" no flow.json) usam 1440 px.
    { name: 'mobile', grep: /@mobile/, use: { viewport: { width: 375, height: 812 } } },
    { name: 'desktop', grep: /@desktop/, use: { viewport: { width: 1440, height: 900 } } },
  ],
  webServer: {
    command: 'node app/src/server.mjs',
    cwd: '..',
    url: `http://127.0.0.1:${PORT}/healthz`,
    env: { PORT: String(PORT), HOST: '127.0.0.1' },
    reuseExistingServer: true,
    timeout: 30_000,
  },
});
