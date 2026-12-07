// Lints the tests only, with the writing-tests rules.
import aiFeedback from 'eslint-plugin-ai-feedback';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';

export default [sonarjs.configs.recommended, unicorn.configs.recommended, aiFeedback.configs['writing-tests'], aiFeedback.configs.readability];
