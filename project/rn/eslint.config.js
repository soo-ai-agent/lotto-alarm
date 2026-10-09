const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ["e2e/**", "stubs/**"],
  },
  {
    files: ["scripts/**"],
    languageOptions: { globals: { __dirname: "readonly" } },
  },
]);
