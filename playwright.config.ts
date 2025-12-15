import { defineConfig, devices } from '@playwright/test';

/**
 * Lue lisää Playwrightin konfiguroinnista: https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './e2e',
  /* Suoritetaan testit CI-ympäristössä rinnakkain */
  fullyParallel: true,
  /* Epäonnistuneiden testien uudelleenyritykset CI:ssä */
  retries: process.env.CI ? 2 : 0,
  /* Työntekijöiden määrä CI:ssä */
  workers: process.env.CI ? 1 : undefined,
  /* Raportoija, jota käytetään. Esim. 'html', 'list' */
  reporter: 'html',
  
  /* Jaetut asetukset kaikille projekteille */
  use: {
    /* Perus-URL, jota käytetään testeissä, esim. `await page.goto('/')` */
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000',

    /* Kerää jäljitystiedot (trace) ensimmäisellä uudelleenyrityksellä epäonnistuneesta testistä. */
    trace: 'on-first-retry',
  },

  /* Määritä projektit eri selaimille */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // Voit ottaa nämä käyttöön laajentaaksesi selainkattavuutta
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],

  /* Käynnistä kehityspalvelin automaattisesti ennen testien ajoa */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});