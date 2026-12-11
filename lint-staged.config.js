export default {
  '*.js': ['eslint --max-warnings=0', 'prettier --check'],
  '*.{json,md,yml,yaml}': 'prettier --check',
};
