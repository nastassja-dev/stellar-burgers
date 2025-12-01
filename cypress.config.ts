import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4000',
    chromeWebSecurity: false,
    viewportWidth: 1280,
    viewportHeight: 800,

    video: false, // видео выключаем
    screenshotOnRunFailure: false, // скриншоты тоже отключаем
    setupNodeEvents(on, config) {
      // implement node event listeners here
    }
  }
});
