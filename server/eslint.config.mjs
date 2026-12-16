// Lints the tests and src, with the writing-tests rules. The built dist folders in src are left out.
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';

export default [{ ignores: ['src/**/dist/'] }, sonarjs.configs.recommended, unicorn.configs.recommended, aiFeedback.configs['writing-tests'], aiFeedback.configs.readability];
