const { defineConfig, globalIgnores } = require('eslint/config');
const expo = require('eslint-config-expo/flat');

module.exports = defineConfig([
  globalIgnores(['**/dist/**', '**/.expo/**', '**/.wrangler/**', '**/ios/**', '**/android/**']),
  expo,
  {
    settings: {
      'import/resolver': { typescript: { project: ['apps/*/tsconfig.json', 'packages/*/tsconfig.json'] } },
    },
  },
]);
