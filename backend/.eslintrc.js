/**
 * Configuration ESLint pour le backend NestJS
 * Étend la configuration partagée du monorepo
 */
module.exports = {
  extends: ['@avi/config/eslint/nestjs'],
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  ignorePatterns: ['dist', 'node_modules'],
};

