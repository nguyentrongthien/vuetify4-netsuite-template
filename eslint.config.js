import {defineConfig, globalIgnores} from 'eslint/config';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';

export default defineConfig([
    ...pluginVue.configs['flat/essential'],
    {
        name: 'app/files-to-lint',
        files: ['**/*.{js,mjs,jsx,vue}'],
    },

    globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

    {
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            "vue/multi-word-component-names": ["error", {
                "ignores": ["Main"],
            }],
        },
    },

    skipFormatting,
]);
