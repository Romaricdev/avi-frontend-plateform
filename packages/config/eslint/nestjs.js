/**
 * Configuration ESLint pour le backend NestJS
 * Étend la configuration de base avec les règles spécifiques backend
 */
module.exports = {
  extends: [require.resolve('./base.js')],
  env: {
    node: true,
    jest: true,
  },
  rules: {
    '@typescript-eslint/interface-name-prefix': 'off',
    '@typescript-eslint/explicit-function-return-type': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-explicit-any': 'warn',
  },
};

