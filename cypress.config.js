const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: "https://the-internet.herokuapp.com",
    baseUrl: "https://demo.automationtesting.in",
    baseUrl: "https://jsonplaceholder.typicode.com",
    setupNodeEvents(on, config) {
    },
  },
});
