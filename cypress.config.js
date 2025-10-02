const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "jityty",
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: 'http://localhost:3000',
    viewportHeight: 600,
    viewportWidth: 660,
    experimentalStudio: true,
  },
});


require('@applitools/eyes-cypress')(module);
